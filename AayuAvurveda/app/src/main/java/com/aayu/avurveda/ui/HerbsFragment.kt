package com.aayu.avurveda.ui

import android.content.Intent
import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.core.content.ContextCompat
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.aayu.avurveda.R
import com.aayu.avurveda.data.Favorites
import com.aayu.avurveda.data.Herb
import com.aayu.avurveda.data.HerbRepository
import com.aayu.avurveda.databinding.FragmentHerbsBinding
import com.google.android.material.chip.Chip
import com.google.android.material.chip.ChipGroup

class HerbsFragment : Fragment() {

    private var _binding: FragmentHerbsBinding? = null
    private val binding get() = _binding!!
    private lateinit var favorites: Favorites
    private var adapter: HerbAdapter? = null
    private var query: String = ""
    private var selectedCategory: String = HerbRepository.CATEGORY_ALL

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentHerbsBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        favorites = Favorites(requireContext())

        buildChips()
        binding.searchInput.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                query = s?.toString().orEmpty()
                refresh()
            }
            override fun afterTextChanged(s: Editable?) {}
        })

        adapter = HerbAdapter(
            items = emptyList(),
            favorites = favorites.all(),
            onClick = { openDetail(it) },
            onFavorite = { favorites.toggle(it.name) }
        )
        binding.herbsRecycler.layoutManager = LinearLayoutManager(requireContext())
        binding.herbsRecycler.adapter = adapter
        refresh()
    }

    private fun buildChips() {
        binding.categoryChips.removeAllViews()
        val categories = HerbRepository.categories + HerbRepository.CATEGORY_FAVORITES
        categories.forEach { category ->
            val chip = Chip(requireContext()).apply {
                text = if (category == HerbRepository.CATEGORY_FAVORITES) "♥ Favorites" else category
                tag = category
                isCheckable = true
                isChecked = category == selectedCategory
                isClickable = true
                setChipBackgroundColor(ContextCompat.getColorStateList(requireContext(), R.color.chip_bg_color))
                setTextColor(ContextCompat.getColorStateList(requireContext(), R.color.chip_text_color))
                chipStrokeWidth = dp(1).toFloat()
                chipStrokeColor = ContextCompat.getColorStateList(requireContext(), R.color.green_light)
                textSize = 12f
                chipMinHeight = dp(36).toFloat()
            }
            binding.categoryChips.addView(chip)
        }
        binding.categoryChips.setOnCheckedStateChangeListener { group: ChipGroup, _: List<Int> ->
            val checkedId = group.checkedChipId
            if (checkedId != View.NO_ID) {
                val chip = group.findViewById<Chip>(checkedId)
                selectedCategory = chip?.tag as? String ?: HerbRepository.CATEGORY_ALL
                refresh()
            }
        }
    }

    private fun refresh() {
        val results = HerbRepository.search(query, selectedCategory, favorites.all())
        adapter?.update(results)
        adapter?.refreshFavorites(favorites.all())
        binding.herbCount.text = "${results.size} herb${if (results.size == 1) "" else "s"}"
        binding.herbsRecycler.visibility = if (results.isEmpty()) View.GONE else View.VISIBLE
        binding.emptyState.visibility = if (results.isEmpty()) View.VISIBLE else View.GONE
        binding.emptyText.text = if (query.isBlank()) {
            "No saved herbs yet.\nTap the heart on any herb to keep it here."
        } else {
            getString(R.string.empty_herbs)
        }
    }

    override fun onResume() {
        super.onResume()
        if (::favorites.isInitialized) {
            adapter?.refreshFavorites(favorites.all())
            refresh()
        }
    }

    private fun openDetail(herb: Herb) {
        startActivity(
            Intent(requireContext(), HerbDetailActivity::class.java)
                .putExtra("herb_name", herb.name)
        )
    }

    private fun dp(value: Int): Int =
        (value * resources.displayMetrics.density).toInt()

    override fun onDestroyView() {
        super.onDestroyView()
        adapter = null
        _binding = null
    }
}
