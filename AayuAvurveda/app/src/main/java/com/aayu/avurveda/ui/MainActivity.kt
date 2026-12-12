package com.aayu.avurveda.ui

import android.content.Intent
import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.aayu.avurveda.R
import com.aayu.avurveda.data.HerbRepository
import com.google.android.material.bottomnavigation.BottomNavigationView

class MainActivity : AppCompatActivity() {

    private lateinit var adapter: HerbAdapter
    private lateinit var herbsSection: LinearLayout
    private lateinit var lifestyleSection: LinearLayout
    private lateinit var tipsSection: LinearLayout
    private lateinit var searchInput: EditText
    private lateinit var herbCount: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        herbsSection = findViewById(R.id.herbsSection)
        lifestyleSection = findViewById(R.id.lifestyleSection)
        tipsSection = findViewById(R.id.tipsSection)
        searchInput = findViewById(R.id.searchInput)
        herbCount = findViewById(R.id.herbCount)

        val recycler = findViewById<RecyclerView>(R.id.herbsRecycler)
        recycler.layoutManager = LinearLayoutManager(this)
        adapter = HerbAdapter(HerbRepository.herbs) { herb ->
            val intent = Intent(this, HerbDetailActivity::class.java)
            intent.putExtra("herb_name", herb.name)
            startActivity(intent)
        }
        recycler.adapter = adapter
        herbCount.text = "${HerbRepository.herbs.size} herbs"

        searchInput.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                val q = s?.toString()?.trim()?.lowercase().orEmpty()
                val filtered = if (q.isEmpty()) HerbRepository.herbs else HerbRepository.herbs.filter {
                    it.name.lowercase().contains(q) ||
                        it.scientificName.lowercase().contains(q) ||
                        it.benefits.any { b -> b.lowercase().contains(q) }
                }
                adapter.update(filtered)
                herbCount.text = "${filtered.size} herbs"
            }
            override fun afterTextChanged(s: Editable?) {}
        })

        setupLifestyle()
        setupTips()

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottomNav)
        bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_herbs -> showSection("herbs")
                R.id.nav_lifestyle -> showSection("lifestyle")
                R.id.nav_tips -> showSection("tips")
                else -> false
            }
            true
        }
        showSection("herbs")
    }

    private fun showSection(section: String) {
        herbsSection.visibility = if (section == "herbs") LinearLayout.VISIBLE else LinearLayout.GONE
        lifestyleSection.visibility = if (section == "lifestyle") LinearLayout.VISIBLE else LinearLayout.GONE
        tipsSection.visibility = if (section == "tips") LinearLayout.VISIBLE else LinearLayout.GONE
    }

    private fun setupLifestyle() {
        val container = findViewById<LinearLayout>(R.id.lifestyleList)
        val items = listOf(
            "🌅  Wake up early (Brahma Muhurta)" to "Rise around sunrise to align with nature's rhythm. Start with a few deep breaths and gratitude.",
            "💧  Drink warm water" to "Begin your day with a glass of warm water to flush toxins and kindle digestion (Agni).",
            "🧘  Practice yoga & pranayama" to "Gentle stretching and breathing exercises balance the doshas and calm the mind.",
            "🥗  Eat fresh, seasonal foods" to "Favor warm, freshly cooked meals. Include all six tastes: sweet, sour, salty, pungent, bitter, astringent.",
            "🕰  Eat at regular times" to "Make lunch your largest meal when digestion is strongest. Keep dinner light and early.",
            "🚶  Move your body daily" to "A brisk walk in nature supports circulation, mood, and healthy digestion.",
            "😴  Sleep by 10 PM" to "Quality sleep restores the body and mind. Avoid screens at least 30 minutes before bed.",
            "🪷  Practice mindfulness" to "Meditation, journaling, or quiet reflection reduces stress and builds inner balance.",
            "🌿  Use herbs wisely" to "Incorporate simple Ayurvedic herbs like tulsi, turmeric, and ginger into your daily routine.",
            "🤝  Nurture positive connections" to "Healthy relationships and a calm environment support overall well-being (Sattva)."
        )
        container.removeAllViews()
        items.forEach { (title, body) ->
            container.addView(makeCard(title, body))
        }
    }

    private fun setupTips() {
        val container = findViewById<LinearLayout>(R.id.tipsList)
        val tips = listOf(
            "Start with warm lemon water" to "A squeeze of lemon in warm water each morning supports digestion and gentle detox.",
            "Spice up your digestion" to "Add cumin, coriander, and fennel to meals to support healthy digestion naturally.",
            "Oil pulling" to "Swish 1 tablespoon of sesame or coconut oil in your mouth for 5-10 minutes in the morning, then spit and rinse.",
            "Self-massage (Abhyanga)" to "A warm oil self-massage before bathing nourishes the skin and calms the nervous system.",
            "Eat mindfully" to "Sit down, avoid distractions, and chew well. How you eat matters as much as what you eat.",
            "Golden milk at night" to "A cup of warm milk with turmeric and a pinch of black pepper promotes restful sleep.",
            "Stay hydrated the Ayurvedic way" to "Sip warm or room-temperature water through the day instead of ice-cold drinks.",
            "Follow the sun" to "Try to align meals and sleep with daylight. A consistent routine supports balance."
        )
        container.removeAllViews()
        val dayOfYear = java.util.Calendar.getInstance().get(java.util.Calendar.DAY_OF_YEAR)
        val tipIndex = dayOfYear % tips.size
        val today = tips[tipIndex]
        val tipOfDayView = findViewById<TextView>(R.id.tipOfDayTitle)
        val tipOfDayBody = findViewById<TextView>(R.id.tipOfDayBody)
        tipOfDayView.text = today.first
        tipOfDayBody.text = today.second

        tips.forEachIndexed { index, (title, body) ->
            val label = if (index == tipIndex) "$title (Today)" else title
            container.addView(makeCard(label, body))
        }
    }

    private fun makeCard(title: String, body: String): LinearLayout {
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(14), dp(16), dp(14))
            background = ContextCompat.getDrawable(this@MainActivity, R.drawable.card_bg)
            val params = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
            params.bottomMargin = dp(12)
            layoutParams = params
        }
        val titleView = TextView(this).apply {
            text = title
            textSize = 16f
            setTextColor(ContextCompat.getColor(this@MainActivity, R.color.text_primary))
            setTypeface(typeface, android.graphics.Typeface.BOLD)
        }
        val bodyView = TextView(this).apply {
            text = body
            textSize = 14f
            setTextColor(ContextCompat.getColor(this@MainActivity, R.color.text_secondary))
            setPadding(0, dp(6), 0, 0)
            setLineSpacing(0f, 1.3f)
        }
        card.addView(titleView)
        card.addView(bodyView)
        return card
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
