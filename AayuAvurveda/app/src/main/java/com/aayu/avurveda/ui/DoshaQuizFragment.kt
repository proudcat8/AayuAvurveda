package com.aayu.avurveda.ui

import android.content.res.ColorStateList
import android.os.Bundle
import android.view.Gravity
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.fragment.app.Fragment
import com.aayu.avurveda.R
import com.aayu.avurveda.data.DoshaQuiz
import com.aayu.avurveda.data.DoshaResult
import com.aayu.avurveda.databinding.FragmentDoshaQuizBinding
import com.google.android.material.button.MaterialButton

class DoshaQuizFragment : Fragment() {

    private var _binding: FragmentDoshaQuizBinding? = null
    private val binding get() = _binding!!

    private val answers = mutableMapOf<Int, String>()
    private var currentIndex = 0
    private var started = false
    private var result: DoshaResult? = null

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentDoshaQuizBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        binding.startQuizButton.setOnClickListener {
            startQuiz()
        }
        binding.quizBackButton.setOnClickListener {
            if (currentIndex > 0) {
                currentIndex--
                answers.remove(currentIndex)
                showQuestion()
            } else {
                showIntro()
            }
        }
        binding.retakeButton.setOnClickListener {
            startQuiz()
        }
        binding.exploreHerbsButton.setOnClickListener {
            (activity as? MainActivity)?.openHerbs()
        }

        if (savedInstanceState != null) {
            started = savedInstanceState.getBoolean(KEY_STARTED, false)
            currentIndex = savedInstanceState.getInt(KEY_INDEX, 0)
            answers.clear()
            savedInstanceState.getStringArrayList(KEY_ANSWERS)?.forEachIndexed { index, value ->
                answers[index] = value
            }
            val resultName = savedInstanceState.getString(KEY_RESULT)
            if (resultName != null && DoshaQuiz.results.containsKey(resultName)) {
                showResult(DoshaQuiz.results[resultName]!!)
            } else if (started) {
                showQuestion()
            } else {
                showIntro()
            }
        } else {
            showIntro()
        }
    }

    private fun startQuiz() {
        answers.clear()
        currentIndex = 0
        result = null
        started = true
        showQuestion()
    }

    private fun showIntro() {
        started = false
        result = null
        currentIndex = 0
        binding.introCard.visibility = View.VISIBLE
        binding.questionCard.visibility = View.GONE
        binding.resultCard.visibility = View.GONE
        binding.root.smoothScrollTo(0, 0)
    }

    private fun showQuestion() {
        val question = DoshaQuiz.questions[currentIndex]
        binding.introCard.visibility = View.GONE
        binding.resultCard.visibility = View.GONE
        binding.questionCard.visibility = View.VISIBLE
        binding.progressText.text = "QUESTION ${currentIndex + 1} OF ${DoshaQuiz.questions.size}"
        binding.quizProgress.max = DoshaQuiz.questions.size
        binding.quizProgress.progress = currentIndex + 1
        binding.questionText.text = question.question
        binding.questionSubtitle.text = question.subtitle
        binding.optionsContainer.removeAllViews()

        question.options.forEach { option ->
            val button = MaterialButton(requireContext()).apply {
                text = option.label
                isAllCaps = false
                gravity = Gravity.START or Gravity.CENTER_VERTICAL
                setTextColor(ContextCompat.getColor(requireContext(), R.color.text_primary))
                textSize = 14f
                backgroundTintList = ColorStateList.valueOf(
                    ContextCompat.getColor(requireContext(), R.color.white)
                )
                strokeWidth = dp(1)
                strokeColor = ColorStateList.valueOf(
                    ContextCompat.getColor(requireContext(), R.color.green_light)
                )
                cornerRadius = dp(14)
                insetTop = 0
                insetBottom = 0
                minHeight = dp(54)
                setPadding(dp(16), dp(13), dp(16), dp(13))
                layoutParams = LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                ).apply { bottomMargin = dp(9) }
                setOnClickListener {
                    answers[currentIndex] = option.dosha
                    if (currentIndex == DoshaQuiz.questions.lastIndex) {
                        showResult(DoshaQuiz.calculate(answers))
                    } else {
                        currentIndex++
                        showQuestion()
                    }
                }
            }
            binding.optionsContainer.addView(button)
        }
        binding.root.smoothScrollTo(0, 0)
    }

    private fun showResult(doshaResult: DoshaResult) {
        result = doshaResult
        started = false
        binding.introCard.visibility = View.GONE
        binding.questionCard.visibility = View.GONE
        binding.resultCard.visibility = View.VISIBLE
        binding.resultEmoji.text = doshaResult.emoji
        binding.resultName.text = doshaResult.name
        binding.resultTagline.text = doshaResult.tagline
        binding.resultQualities.text = doshaResult.qualities.joinToString("   ·   ")
        binding.resultDescription.text = doshaResult.description
        binding.resultHerbs.text = "Helpful herbs to explore: ${doshaResult.herbs.joinToString(" · ")}"
        binding.resultTips.removeAllViews()
        doshaResult.balanceTips.forEach { tip ->
            val textView = TextView(requireContext()).apply {
                text = "•  $tip"
                textSize = 13f
                setTextColor(ContextCompat.getColor(requireContext(), R.color.text_secondary))
                setLineSpacing(0f, 1.3f)
                setPadding(0, dp(3), 0, dp(3))
            }
            binding.resultTips.addView(textView)
        }
        binding.root.smoothScrollTo(0, 0)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putBoolean(KEY_STARTED, started)
        outState.putInt(KEY_INDEX, currentIndex)
        outState.putStringArrayList(KEY_ANSWERS, ArrayList(answers.values))
        outState.putString(KEY_RESULT, result?.name)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    private companion object {
        const val KEY_STARTED = "quiz_started"
        const val KEY_INDEX = "quiz_index"
        const val KEY_ANSWERS = "quiz_answers"
        const val KEY_RESULT = "quiz_result"
    }
}
