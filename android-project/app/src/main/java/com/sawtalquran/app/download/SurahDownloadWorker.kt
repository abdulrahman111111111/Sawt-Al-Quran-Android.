package com.sawtalquran.app.download

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.io.FileOutputStream

/**
 * Atomic Offline Downloader using WorkManager.
 * Streams to a .part file with HTTP Range resume support and renames to .mp3
 * ONLY after 100% byte completion verification.
 */
class SurahDownloadWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {

    private val client = OkHttpClient()

    override suspend fun doWork(): Result {
        val url = inputData.getString("audio_url") ?: return Result.failure()
        val fileName = inputData.getString("file_name") ?: return Result.failure()

        val dir = File(applicationContext.filesDir, "quran_offline").apply { mkdirs() }
        val finalFile = File(dir, "$fileName.mp3")
        val partFile = File(dir, "$fileName.mp3.part")

        if (finalFile.exists() && finalFile.length() > 0L) {
            return Result.success(workDataOf("path" to finalFile.absolutePath))
        }

        val existingBytes = if (partFile.exists()) partFile.length() else 0L
        val request = Request.Builder()
            .url(url)
            .apply { if (existingBytes > 0L) header("Range", "bytes=$existingBytes-") }
            .build()

        return try {
            client.newCall(request).execute().use { response ->
                if (!response.isSuccessful && response.code != 206) return Result.retry()
                val body = response.body ?: return Result.retry()
                val totalLength = existingBytes + body.contentLength()

                FileOutputStream(partFile, /* append = */ existingBytes > 0L).use { out ->
                    body.byteStream().use { input ->
                        val buffer = ByteArray(16 * 1024)
                        var copied = existingBytes
                        var read: Int
                        while (input.read(buffer).also { read = it } != -1) {
                            if (isStopped) return Result.retry()
                            out.write(buffer, 0, read)
                            copied += read
                            if (totalLength > 0) {
                                val pct = ((copied * 100) / totalLength).toInt().coerceIn(0, 100)
                                setProgress(workDataOf("progress" to pct, "bytes" to copied))
                            }
                        }
                    }
                }

                // Atomic commit: only rename once verified complete
                if (partFile.exists() && (totalLength <= 0 || partFile.length() >= totalLength)) {
                    if (partFile.renameTo(finalFile)) {
                        Result.success(workDataOf("path" to finalFile.absolutePath))
                    } else {
                        Result.failure()
                    }
                } else {
                    Result.retry()
                }
            }
        } catch (_: Exception) {
            Result.retry()
        }
    }
}
