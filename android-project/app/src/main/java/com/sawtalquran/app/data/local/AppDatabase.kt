package com.sawtalquran.app.data.local

import androidx.room.*
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "downloads")
data class DownloadEntity(
    @PrimaryKey val id: String, // reciterId:moshafId:surahNumber
    val reciterId: Int,
    val moshafId: Int,
    val reciterNameArabic: String,
    val surahNumber: Int,
    val surahNameArabic: String,
    val localFilePath: String?,
    val audioUrl: String,
    val downloadedBytes: Long,
    val totalBytes: Long,
    val status: String, // QUEUED, DOWNLOADING, PAUSED, COMPLETED, FAILED
    val verifiedAtomic: Boolean,
    val updatedAt: Long
)

@Entity(tableName = "favorites")
data class FavoriteEntity(
    @PrimaryKey val key: String, // reciter:ID or surah:NUM
    val type: String,
    val refId: Int,
    val createdAt: Long
)

@Entity(tableName = "recent_plays")
data class RecentPlayEntity(
    @PrimaryKey val id: String,
    val reciterId: Int,
    val moshafId: Int,
    val surahNumber: Int,
    val positionMs: Long,
    val playedAt: Long
)

@Dao
interface SawtDao {
    @Query("SELECT * FROM downloads ORDER BY updatedAt DESC")
    fun observeDownloads(): Flow<List<DownloadEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertDownload(entity: DownloadEntity)

    @Query("DELETE FROM downloads WHERE id = :id")
    suspend fun deleteDownload(id: String)

    @Query("SELECT * FROM favorites ORDER BY createdAt DESC")
    fun observeFavorites(): Flow<List<FavoriteEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertFavorite(favorite: FavoriteEntity)

    @Query("DELETE FROM favorites WHERE key = :key")
    suspend fun deleteFavorite(key: String)

    @Query("SELECT * FROM recent_plays ORDER BY playedAt DESC LIMIT 25")
    fun observeRecent(): Flow<List<RecentPlayEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertRecent(entry: RecentPlayEntity)
}

@Database(
    entities = [DownloadEntity::class, FavoriteEntity::class, RecentPlayEntity::class],
    version = 1,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun sawtDao(): SawtDao
}
