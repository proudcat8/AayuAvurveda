package com.aayu.avurveda.ui

import android.os.Bundle
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.aayu.avurveda.R
import com.aayu.avurveda.data.HerbRepository

class HerbDetailActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_herb_detail)

        val herbName = intent.getStringExtra("herb_name") ?: return finish()
        val herb = HerbRepository.getByName(herbName) ?: return finish()

        findViewById<ImageView>(R.id.backButton).setOnClickListener { onBackPressedDispatcher.onBackPressed() }

        findViewById<TextView>(R.id.detailEmoji).text = herb.emoji
        findViewById<TextView>(R.id.detailName).text = herb.name
        findViewById<TextView>(R.id.detailScientific).text = herb.scientificName
        findViewById<TextView>(R.id.detailDescription).text = herb.shortDescription
        findViewById<TextView>(R.id.detailUsage).text = herb.usage

        val benefitsContainer = findViewById<LinearLayout>(R.id.benefitsContainer)
        benefitsContainer.removeAllViews()
        herb.benefits.forEach { benefit ->
            val tv = TextView(this).apply {
                text = "•  $benefit"
                textSize = 15f
                setTextColor(ContextCompat.getColor(this@HerbDetailActivity, R.color.text_secondary))
                setPadding(0, dp(4), 0, dp(4))
                setLineSpacing(0f, 1.3f)
            }
            benefitsContainer.addView(tv)
        }
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
