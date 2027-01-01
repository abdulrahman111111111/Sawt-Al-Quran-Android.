package com.sawtalquran.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import com.sawtalquran.app.ui.screens.SawtAlQuranNavHost
import com.sawtalquran.app.ui.theme.SawtAlQuranTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            SawtAlQuranTheme {
                SawtAlQuranNavHost()
            }
        }
    }
}
