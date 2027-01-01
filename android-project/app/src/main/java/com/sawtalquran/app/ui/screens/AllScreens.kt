package com.sawtalquran.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.sawtalquran.app.ui.glass.CrystalMedallion
import com.sawtalquran.app.ui.glass.GlassPreset
import com.sawtalquran.app.ui.glass.LiquidGlassSurface
import com.sawtalquran.app.ui.glass.ObsidianPrismPillButton
import com.sawtalquran.app.ui.theme.LiquidPalette

private val sampleReciters = listOf(
    "مشاري بن راشد العفاسي",
    "عبد الباسط عبد الصمد",
    "محمد صديق المنشاوي",
    "محمود خليل الحصري",
    "سعد الغامدي"
)

@Composable
fun SawtAlQuranNavHost() {
    val navController = rememberNavController()
    val pearlBackdrop = Brush.verticalGradient(
        listOf(LiquidPalette.MistWhite, LiquidPalette.PearlSilver, LiquidPalette.Platinum)
    )

    Box(modifier = Modifier.fillMaxSize().background(pearlBackdrop)) {
        NavHost(navController = navController, startDestination = "splash") {
            composable("splash") {
                SplashScreen(
                    onStartListening = { navController.navigate("home") },
                    onBrowseReciters = { navController.navigate("reciters") }
                )
            }
            composable("home") {
                HomeScreen(
                    onOpenReciters = { navController.navigate("reciters") },
                    onOpenSurahs = { navController.navigate("surahs") },
                    onOpenPlayer = { navController.navigate("player") },
                    onOpenLibrary = { navController.navigate("library") }
                )
            }
            composable("reciters") {
                ReciterDirectoryScreen(onOpenPlayer = { navController.navigate("player") })
            }
            composable("surahs") {
                SurahIndexScreen(onOpenPlayer = { navController.navigate("player") })
            }
            composable("player") {
                FullPlayerScreen(onBack = { navController.popBackStack() })
            }
            composable("library") {
                LibraryDownloadsScreen()
            }
        }
    }
}

@Composable
fun SplashScreen(onStartListening: () -> Unit, onBrowseReciters: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxSize().padding(24.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        LiquidGlassSurface(
            preset = GlassPreset.IRIDESCENT_CRYSTAL,
            cornerRadius = 36.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier.fillMaxWidth().padding(32.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text("صوت القرآن", fontSize = 42.sp, color = LiquidPalette.TextMain)
                Spacer(Modifier.height(6.dp))
                Text(
                    "SAWT AL-QURAN",
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = LiquidPalette.TextSecondary
                )
                Spacer(Modifier.height(28.dp))
                ObsidianPrismPillButton(label = "Start Listening", onClick = onStartListening)
                Spacer(Modifier.height(12.dp))
                LiquidGlassSurface(
                    preset = GlassPreset.CLEAR_CRYSTAL,
                    cornerRadius = 999.dp,
                    modifier = Modifier.clickable(onClick = onBrowseReciters)
                ) {
                    Text(
                        "Browse Reciters",
                        modifier = Modifier.padding(horizontal = 24.dp, vertical = 12.dp),
                        color = LiquidPalette.TextMain,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }
    }
}

@Composable
fun HomeScreen(
    onOpenReciters: () -> Unit,
    onOpenSurahs: () -> Unit,
    onOpenPlayer: () -> Unit,
    onOpenLibrary: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
        contentPadding = PaddingValues(vertical = 24.dp)
    ) {
        item {
            Text(
                "SAWT AL-QURAN",
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold,
                color = LiquidPalette.TextMain
            )
        }
        item {
            LiquidGlassSurface(preset = GlassPreset.IRIDESCENT_CRYSTAL, modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    CrystalMedallion(fullArabicName = sampleReciters.first(), size = 148.dp, onClick = onOpenPlayer)
                    Spacer(Modifier.height(14.dp))
                    ObsidianPrismPillButton(label = "Play Today's Recitation", onClick = onOpenPlayer)
                }
            }
        }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                items(sampleReciters) { name ->
                    CrystalMedallion(fullArabicName = name, size = 112.dp, onClick = onOpenReciters)
                }
            }
        }
        item {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                LiquidGlassSurface(modifier = Modifier.weight(1f).clickable(onClick = onOpenSurahs)) {
                    Text("114 Surahs", modifier = Modifier.padding(18.dp), fontWeight = FontWeight.SemiBold)
                }
                LiquidGlassSurface(modifier = Modifier.weight(1f).clickable(onClick = onOpenLibrary)) {
                    Text("Offline Library", modifier = Modifier.padding(18.dp), fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
}

@Composable
fun ReciterDirectoryScreen(onOpenPlayer: () -> Unit) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        items(sampleReciters) { reciterName ->
            LiquidGlassSurface(preset = GlassPreset.FROSTED_CRYSTAL, modifier = Modifier.fillMaxWidth()) {
                Row(modifier = Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    CrystalMedallion(fullArabicName = reciterName, size = 84.dp, onClick = onOpenPlayer)
                    Spacer(Modifier.width(16.dp))
                    Text("114 surahs available", color = LiquidPalette.TextSecondary, fontSize = 13.sp)
                }
            }
        }
    }
}

@Composable
fun SurahIndexScreen(onOpenPlayer: () -> Unit) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        items(114) { idx ->
            LiquidGlassSurface(
                preset = GlassPreset.FROSTED_CRYSTAL,
                cornerRadius = 22.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth().padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Surah ${idx + 1}", fontWeight = FontWeight.SemiBold, color = LiquidPalette.TextMain)
                    ObsidianPrismPillButton(label = "Play", onClick = onOpenPlayer)
                }
            }
        }
    }
}

@Composable
fun FullPlayerScreen(onBack: () -> Unit) {
    Box(
        modifier = Modifier.fillMaxSize().background(
            Brush.verticalGradient(listOf(LiquidPalette.SoftGraphite, LiquidPalette.Obsidian))
        ).padding(24.dp),
        contentAlignment = Alignment.Center
    ) {
        LiquidGlassSurface(
            preset = GlassPreset.DARK_OBSIDIAN,
            cornerRadius = 36.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(28.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                CrystalMedallion(fullArabicName = sampleReciters.first(), size = 180.dp, darkMode = true)
                Spacer(Modifier.height(24.dp))
                Text("سورة الفاتحة", color = LiquidPalette.PearlGlow, fontSize = 26.sp)
                Spacer(Modifier.height(20.dp))
                ObsidianPrismPillButton(label = "Back", onClick = onBack)
            }
        }
    }
}

@Composable
fun LibraryDownloadsScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(20.dp)) {
        LiquidGlassSurface(preset = GlassPreset.IRIDESCENT_CRYSTAL, modifier = Modifier.fillMaxWidth()) {
            Column(modifier = Modifier.padding(20.dp)) {
                Text("Offline Storage & Downloads", fontWeight = FontWeight.Bold, color = LiquidPalette.TextMain)
                Spacer(Modifier.height(6.dp))
                Text("Atomic WorkManager verification enabled.", color = LiquidPalette.TextSecondary, fontSize = 13.sp)
            }
        }
    }
}
