package com.aayu.avurveda.ui

import android.os.Bundle
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.fragment.app.Fragment
import com.aayu.avurveda.R
import com.aayu.avurveda.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private var currentTag: String? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.bottomNav.setOnItemSelectedListener { item ->
            switchTo(item.itemId)
            true
        }

        switchTo(binding.bottomNav.selectedItemId)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (binding.bottomNav.selectedItemId != R.id.nav_home) {
                    binding.bottomNav.selectedItemId = R.id.nav_home
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })
    }

    private fun switchTo(itemId: Int) {
        val tag = when (itemId) {
            R.id.nav_herbs -> "herbs"
            R.id.nav_lifestyle -> "lifestyle"
            R.id.nav_quiz -> "quiz"
            else -> "home"
        }
        if (tag == currentTag) return
        currentTag = tag
        val fm = supportFragmentManager
        val existing = fm.findFragmentByTag(tag)
        val transaction = fm.beginTransaction()
        fm.fragments.forEach { if (it.tag != tag) transaction.hide(it) }
        if (existing != null) {
            transaction.show(existing)
        } else {
            transaction.add(R.id.fragmentContainer, createFragment(tag), tag)
        }
        transaction.commit()
    }

    private fun createFragment(tag: String): Fragment = when (tag) {
        "herbs" -> HerbsFragment()
        "lifestyle" -> LifestyleFragment()
        "quiz" -> DoshaQuizFragment()
        else -> HomeFragment()
    }

    fun openHerbs() {
        binding.bottomNav.selectedItemId = R.id.nav_herbs
    }

    fun openQuiz() {
        binding.bottomNav.selectedItemId = R.id.nav_quiz
    }

    fun openLifestyle() {
        binding.bottomNav.selectedItemId = R.id.nav_lifestyle
    }

    fun toast(message: String) {
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show()
    }
}
