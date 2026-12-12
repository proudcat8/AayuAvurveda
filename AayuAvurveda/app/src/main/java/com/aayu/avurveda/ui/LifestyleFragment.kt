package com.aayu.avurveda.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.fragment.app.Fragment
import com.aayu.avurveda.R
import com.aayu.avurveda.data.LifestyleRepository
import com.aayu.avurveda.data.TipRepository
import com.aayu.avurveda.databinding.FragmentLifestyleBinding
import com.aayu.avurveda.databinding.ItemGuidelineBinding
import com.aayu.avurveda.databinding.ItemRoutineBinding

class LifestyleFragment : Fragment() {

    private var _binding: FragmentLifestyleBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentLifestyleBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        val inflater = LayoutInflater.from(requireContext())

        LifestyleRepository.routine.forEach { block ->
            val item = ItemRoutineBinding.inflate(inflater, binding.routineContainer, false)
            item.routineEmoji.text = block.emoji
            item.routineTime.text = block.time.uppercase()
            item.routineTitle.text = block.title
            item.routineBody.text = block.body
            block.items.forEach { line ->
                item.routineItems.addView(bullet(line, item.routineItems))
            }
            binding.routineContainer.addView(item.root)
        }

        LifestyleRepository.guidelines.forEach { guideline ->
            val item = ItemGuidelineBinding.inflate(inflater, binding.guidelineContainer, false)
            item.guidelineEmoji.text = guideline.emoji
            item.guidelineTitle.text = guideline.title
            item.guidelineBody.text = guideline.body
            binding.guidelineContainer.addView(item.root)
        }

        TipRepository.tips.forEach { tip ->
            val item = ItemGuidelineBinding.inflate(inflater, binding.tipsContainer, false)
            item.guidelineEmoji.text = tip.emoji
            item.guidelineTitle.text = tip.title
            item.guidelineBody.text = tip.body
            binding.tipsContainer.addView(item.root)
        }
    }

    private fun bullet(text: String, parent: LinearLayout): TextView {
        return TextView(requireContext()).apply {
            this.text = "•  $text"
            textSize = 13f
            setTextColor(ContextCompat.getColor(requireContext(), R.color.text_secondary))
            setLineSpacing(0f, 1.3f)
            val params = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
            params.topMargin = dp(3)
            layoutParams = params
        }
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
