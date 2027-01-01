package com.sawtalquran.app.ui.glass

import android.graphics.RenderEffect
import android.graphics.RuntimeShader
import android.graphics.Shader
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sawtalquran.app.ui.theme.LiquidPalette

enum class GlassPreset {
    CLEAR_CRYSTAL,
    FROSTED_CRYSTAL,
    IRIDESCENT_CRYSTAL,
    SOFT_TRANSLUCENT,
    DARK_OBSIDIAN
}

object GlassCapability {
    val supportsRenderEffectBlur: Boolean
        get() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S // Android 12+

    val supportsAgslRefraction: Boolean
        get() = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU // Android 13+

    @RequiresApi(Build.VERSION_CODES.S)
    fun createFrostedBlurEffect(radiusPx: Float = 24f): RenderEffect {
        return RenderEffect.createBlurEffect(radiusPx, radiusPx, Shader.TileMode.CLAMP)
    }

    @RequiresApi(Build.VERSION_CODES.TIRAMISU)
    fun createOpticalRefractionEffect(width: Float, height: Float): RenderEffect {
        val shader = RuntimeShader(OPTICAL_EDGE_AGSL).apply {
            setFloatUniform("resolution", width.coerceAtLeast(1f), height.coerceAtLeast(1f))
        }
        return RenderEffect.createRuntimeShaderEffect(shader, "content")
    }
}

private const val OPTICAL_EDGE_AGSL = """
uniform shader content;
uniform float2 resolution;
half4 main(float2 coord) {
    float2 uv = coord / resolution;
    float edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float offset = smoothstep(0.08, 0.0, edge) * 3.0;
    half4 r = content.eval(coord + float2(offset, 0.0));
    half4 g = content.eval(coord);
    half4 b = content.eval(coord - float2(offset, 0.0));
    return half4(r.r, g.g, b.b, g.a);
}
"""

/**
 * Multi-layer Liquid Glass Surface with graceful Android 8 (API 26) fallback.
 */
@Composable
fun LiquidGlassSurface(
    modifier: Modifier = Modifier,
    preset: GlassPreset = GlassPreset.FROSTED_CRYSTAL,
    cornerRadius: Dp = 28.dp,
    content: @Composable BoxScope.() -> Unit
) {
    val shape = RoundedCornerShape(cornerRadius)
    val fillBrush = when (preset) {
        GlassPreset.DARK_OBSIDIAN -> Brush.linearGradient(
            listOf(LiquidPalette.SoftGraphite.copy(alpha = 0.84f), LiquidPalette.Obsidian.copy(alpha = 0.90f))
        )
        GlassPreset.CLEAR_CRYSTAL -> Brush.linearGradient(
            listOf(Color.White.copy(alpha = 0.56f), LiquidPalette.PearlGlow.copy(alpha = 0.28f), Color.White.copy(alpha = 0.45f))
        )
        else -> Brush.linearGradient(
            listOf(Color.White.copy(alpha = 0.74f), LiquidPalette.PearlGlow.copy(alpha = 0.50f), LiquidPalette.Platinum.copy(alpha = 0.58f))
        )
    }

    val rimBrush = if (preset == GlassPreset.IRIDESCENT_CRYSTAL || preset == GlassPreset.DARK_OBSIDIAN) {
        Brush.linearGradient(
            listOf(
                Color.White.copy(alpha = 0.92f),
                LiquidPalette.IceCyan.copy(alpha = 0.82f),
                LiquidPalette.ElectricBlue.copy(alpha = 0.76f),
                LiquidPalette.IrisViolet.copy(alpha = 0.80f),
                LiquidPalette.SoftMagenta.copy(alpha = 0.78f),
                LiquidPalette.RoseChampagne.copy(alpha = 0.84f)
            )
        )
    } else {
        Brush.linearGradient(listOf(Color.White.copy(alpha = 0.95f), Color.White.copy(alpha = 0.65f)))
    }

    Box(
        modifier = modifier
            .shadow(
                elevation = if (preset == GlassPreset.DARK_OBSIDIAN) 18.dp else 12.dp,
                shape = shape,
                ambientColor = LiquidPalette.ElectricBlue.copy(alpha = 0.22f),
                spotColor = LiquidPalette.Obsidian.copy(alpha = 0.18f)
            )
            .clip(shape)
            .background(fillBrush)
            .border(width = 1.4.dp, brush = rimBrush, shape = shape),
        content = content
    )
}

/**
 * Glossy Obsidian Pill CTA with continuous glowing rainbow edge ring.
 */
@Composable
fun ObsidianPrismPillButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val interactionSource = remember { MutableInteractionSource() }
    val pressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) 0.96f else 1f,
        animationSpec = spring(dampingRatio = 0.65f, stiffness = Spring.StiffnessMedium),
        label = "pillScale"
    )

    val rainbowBrush = Brush.horizontalGradient(
        listOf(
            LiquidPalette.IceCyan,
            LiquidPalette.Success,
            LiquidPalette.ElectricBlue,
            LiquidPalette.IrisViolet,
            LiquidPalette.SoftMagenta,
            LiquidPalette.RoseChampagne
        )
    )

    Box(
        contentAlignment = Alignment.Center,
        modifier = modifier
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .heightIn(min = 52.dp)
            .shadow(16.dp, CircleShape, ambientColor = LiquidPalette.IrisViolet.copy(alpha = 0.45f))
            .clip(CircleShape)
            .background(Brush.verticalGradient(listOf(LiquidPalette.SoftGraphite, LiquidPalette.Obsidian)))
            .padding(2.dp)
            .border(2.dp, rainbowBrush, CircleShape)
            .clickable(interactionSource = interactionSource, indication = null, onClick = onClick)
            .padding(horizontal = 28.dp, vertical = 14.dp)
    ) {
        Text(
            text = label,
            color = LiquidPalette.MistWhite,
            fontSize = 15.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1
        )
    }
}

/**
 * Signature Islamic Crystal Circular Medallion.
 * Renders the FULL Arabic name inside an 8-point geometric crystal circle (no photos or initials).
 */
@Composable
fun CrystalMedallion(
    fullArabicName: String,
    size: Dp = 128.dp,
    darkMode: Boolean = false,
    onClick: () -> Unit = {}
) {
    val interactionSource = remember { MutableInteractionSource() }
    val pressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) 0.95f else 1f,
        animationSpec = spring(dampingRatio = 0.7f, stiffness = Spring.StiffnessMediumLow),
        label = "medallionScale"
    )

    Box(
        contentAlignment = Alignment.Center,
        modifier = Modifier
            .size(size)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .shadow(16.dp, CircleShape, ambientColor = LiquidPalette.ElectricBlue.copy(alpha = 0.28f))
            .clip(CircleShape)
            .background(
                if (darkMode) {
                    Brush.radialGradient(
                        listOf(
                            Color.White.copy(alpha = 0.18f),
                            LiquidPalette.SoftGraphite,
                            LiquidPalette.Obsidian
                        )
                    )
                } else {
                    Brush.radialGradient(
                        listOf(
                            Color.White.copy(alpha = 0.95f),
                            LiquidPalette.PearlGlow.copy(alpha = 0.75f),
                            LiquidPalette.CrystalGrey.copy(alpha = 0.55f)
                        )
                    )
                }
            )
            .border(
                width = 2.2.dp,
                brush = Brush.sweepGradient(
                    listOf(
                        Color.White,
                        LiquidPalette.IceCyan,
                        LiquidPalette.ElectricBlue,
                        LiquidPalette.IrisViolet,
                        LiquidPalette.SoftMagenta,
                        LiquidPalette.RoseChampagne,
                        Color.White
                    )
                ),
                shape = CircleShape
            )
            .clickable(interactionSource = interactionSource, indication = null, onClick = onClick)
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val side = this.size.minDimension * 0.58f
            val topLeft = Offset((this.size.width - side) / 2f, (this.size.height - side) / 2f)
            val stroke = Stroke(width = 1.2f)
            val tint = LiquidPalette.IrisViolet.copy(alpha = if (darkMode) 0.45f else 0.30f)
            drawRect(color = tint, topLeft = topLeft, size = Size(side, side), style = stroke)
            rotate(45f) {
                drawRect(
                    color = LiquidPalette.IceCyan.copy(alpha = if (darkMode) 0.45f else 0.32f),
                    topLeft = topLeft,
                    size = Size(side, side),
                    style = stroke
                )
            }
        }
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
            Text(
                text = fullArabicName,
                color = if (darkMode) LiquidPalette.PearlGlow else LiquidPalette.TextMain,
                fontSize = if (size >= 160.dp) 18.sp else 13.sp,
                fontWeight = FontWeight.SemiBold,
                textAlign = TextAlign.Center,
                lineHeight = 19.sp,
                modifier = Modifier.padding(horizontal = 14.dp)
            )
        }
    }
}
