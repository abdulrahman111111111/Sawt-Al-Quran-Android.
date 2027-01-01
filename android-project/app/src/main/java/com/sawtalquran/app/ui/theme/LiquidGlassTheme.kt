package com.sawtalquran.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

object LiquidPalette {
    val PearlSilver = Color(0xFFE9EEF0)
    val CrystalGrey = Color(0xFFC5D0D6)
    val MistWhite = Color(0xFFF7F9FA)
    val Platinum = Color(0xFFDCE3E7)
    val SoftGraphite = Color(0xFF252A32)
    val Obsidian = Color(0xFF101318)

    // Iridescent optical reflections
    val IceCyan = Color(0xFF70E5F4)
    val ElectricBlue = Color(0xFF629BFA)
    val IrisViolet = Color(0xFFA98BFA)
    val SoftMagenta = Color(0xFFE78CD4)
    val RoseChampagne = Color(0xFFFFC29C)
    val PearlGlow = Color(0xFFF5FAFF)

    // Functional colors
    val Success = Color(0xFF49D7A5)
    val Progress = Color(0xFF75E7CE)
    val Error = Color(0xFFE98D9B)
    val TextMain = Color(0xFF252B32)
    val TextSecondary = Color(0xFF68737D)
}

private val PearlColorScheme = lightColorScheme(
    primary = LiquidPalette.ElectricBlue,
    secondary = LiquidPalette.IrisViolet,
    tertiary = LiquidPalette.SoftMagenta,
    background = LiquidPalette.PearlSilver,
    surface = LiquidPalette.MistWhite,
    onPrimary = Color.White,
    onBackground = LiquidPalette.TextMain,
    onSurface = LiquidPalette.TextMain,
    error = LiquidPalette.Error
)

@Composable
fun SawtAlQuranTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = PearlColorScheme,
        content = content
    )
}
