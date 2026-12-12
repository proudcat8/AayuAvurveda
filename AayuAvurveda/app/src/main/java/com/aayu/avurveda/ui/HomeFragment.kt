package com.aayu.avurveda.ui

import android.content.Intent
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.aayu.avurveda.data.Favorites
import com.aayu.avurveda.data.Herb
import com.aayu.avurveda.data.HerbRepository
import com.aayu.avurveda.data.TipRepository
import com.aayu.avurveda.databinding.FragmentHomeBinding

class HomeFragment : Fragment() {

    private var _binding: FragmentHomeBinding? = null
    private val binding get() = _binding!!
    private lateinit var favorites: Favorites
    private var featuredAdapter: FeaturedHerbAdapter? = null

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentHomeBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        favorites = Favorites(requireContext())

        val tip = TipRepository.tipOfDay()
        binding.tipEmoji.text = tip.emoji
        binding.tipTitle.text = tip.title
        binding.tipBody.text = tip.body

        binding.heroQuizButton.setOnClickListener {
            (activity as? MainActivity)?.openQuiz()
        }
        binding.seeAllHerbs.setOnClickListener {
            (activity as? MainActivity)?.openHerbs()
        }
        binding.seeLifestyle.setOnClickListener {
            (activity as? MainActivity)?.openLifestyle()
        }
        binding.rhythmMorning.setOnClickListener {
            (activity as? MainActivity)?.openLifestyle()
        }
        binding.rhythmMidday.setOnClickListener {
            (activity as? MainActivity)?.openLifestyle()
        }
        binding.rhythmEvening.setOnClickListener {
            (activity as? MainActivity)?.openLifestyle()
        }
        binding.tipCard.setOnClickListener {
            (activity as? MainActivity)?.openLifestyle()
        }

        featuredAdapter = FeaturedHerbAdapter(
            items = HerbRepository.featured,
            favorites = favorites.all(),
            onClick = { openDetail(it) },
            onFavorite = { favorites.toggle(it.name) }
        )
        binding.featuredRecycler.apply {
            layoutManager = LinearLayoutManager(requireContext(), LinearLayoutManager.HORIZONTAL, false)
            adapter = featuredAdapter
            setHasFixedSize(false)
        }
    }

    override fun onResume() {
        super.onResume()
        if (::favorites.isInitialized) {
            featuredAdapter?.refreshFavorites(favorites.all())
        }
    }

    private fun openDetail(herb: Herb) {
        startActivity(
            Intent(requireContext(), HerbDetailActivity::class.java)
                .putExtra("herb_name", herb.name)
        )
    }

    override fun onDestroyView() {
        super.onDestroyView()
        featuredAdapter = null
        _binding = null
    }
}
