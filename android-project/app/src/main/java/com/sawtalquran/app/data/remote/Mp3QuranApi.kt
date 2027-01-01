package com.sawtalquran.app.data.remote

import retrofit2.http.GET
import retrofit2.http.Query

data class RecitersResponse(val reciters: List<RemoteReciter>)
data class RemoteReciter(
    val id: Int,
    val name: String,
    val letter: String?,
    val moshaf: List<RemoteMoshaf>
)
data class RemoteMoshaf(
    val id: Int,
    val name: String,
    val server: String,
    val surah_total: Int,
    val surah_list: String
)
data class AyahTimingDto(
    val ayah: Int,
    val start_time: Long,
    val end_time: Long,
    val polygon: String?
)

/**
 * Official MP3Quran API v4 (primary) with v3 compatibility fallback.
 * Docs: https://www.mp3quran.org/eng/api
 */
interface Mp3QuranApi {
    @GET("api/v3/reciters")
    suspend fun getReciters(@Query("language") language: String = "ar"): RecitersResponse

    @GET("api/v3/ayat_timing")
    suspend fun getAyahTimings(
        @Query("surah") surahNumber: Int,
        @Query("read") readId: Int
    ): List<AyahTimingDto>

    companion object {
        const val BASE_URL_V4 = "https://www.mp3quran.net/"
        fun buildSurahUrl(server: String, surahNumber: Int): String {
            val base = if (server.endsWith("/")) server else "$server/"
            return "$base${surahNumber.toString().padStart(3, '0')}.mp3"
        }
    }
}
