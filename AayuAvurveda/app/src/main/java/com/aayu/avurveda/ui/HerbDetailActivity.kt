package com.aayu.avurveda.ui

import android.content.Intent
import android.content.res.ColorStateList
import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.aayu.avurveda.R
import com.aayu.avurveda.data.Favorites
import com.aayu.avurveda.data.Herb
import com.aayu.avurveda.data.HerbRepository
import com.aayu.avurveda.databinding.ActivityHerbDetailBinding

class HerbDetailActivity : AppCompatActivity() {

    private lateinit var binding: ActivityHerbDetailBinding
    private lateinit var herb: Herb
    private lateinit var favorites: Favorites

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityHerbDetailBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val herbName = intent.getStringExtra("herb_name")
        val found = herbName?.let { HerbRepository.getByName(it) }
        if (found == null) {
            finish()
            return
        }
        herb = found
        favorites = Favorites(this)

        binding.backButton.setOnClickListener { onBackPressedDispatcher.onBackPressed() }
        binding.favoriteButton.setOnClickListener {
            val nowFavorite = favorites.toggle(herb.name)
            updateFavoriteIcon()
            val message = if (nowFavorite) {
                "${herb.name} saved to your favorites"
            } else {
                "${herb.name} removed from favorites"
            }
            android.widget.Toast.makeText(this, message, android.widget.Toast.LENGTH_SHORT).show()
        }
        binding.shareButton.setOnClickListener { shareHerb() }

        binding.detailEmoji.text = herb.emoji
        binding.detailName.text = herb.name
        binding.detailScientific.text = herb.scientificName
        binding.detailCategory.text = herb.category.uppercase()
        binding.detailDescription.text = herb.shortDescription
        binding.detailUsage.text = herb.usage
        binding.detailSafety.text = herb.safety
        binding.detailDosha.text = herb.doshaEffect

        binding.benefitsContainer.removeAllViews()
        herb.benefits.forEach { benefit ->
            val text = TextView(this).apply {
                text = "•  $benefit"
                textSize = 14f
                setTextColor(ContextCompat.getColor(this@HerbDetailActivity, R.color.text_secondary))
                setLineSpacing(0f, 1.35f)
                setPadding(0, dp(4), 0, dp(4))
            }
            binding.benefitsContainer.addView(text)
        }

        updateFavoriteIcon()
    }

    override fun onResume() {
        super.onResume()
        if (::favorites.isInitialized) updateFavoriteIcon()
    }

    private fun updateFavoriteIcon() {
        val saved = favorites.contains(herb.name)
        binding.favoriteButton.setImageResource(
            if (saved) R.drawable.ic_heart_filled else R.drawable.ic_heart
        )
        binding.favoriteButton.imageTintList = if (saved) {
            null
        } else {
            ColorStateList.valueOf(ContextCompat.getColor(this, R.color.white))
        }
    }

    private fun shareHerb() {
        val text = buildString {
            append("🌿 ${herb.name} (${herb.scientificName})\n\n")
            append(herb.shortDescription).append("\n\n")
            append("Benefits:\n")
            herb.benefits.forEach { append("• ").append(it).append('\n') }
            append("\nHow to use: ").append(herb.usage).append('\n')
            append("\nShared from Aayu Avurveda")
        }
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, text)
        }
        startActivity(Intent.createChooser(intent, getString(R.string.share_herb)))
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
