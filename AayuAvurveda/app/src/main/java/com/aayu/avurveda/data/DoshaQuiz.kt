package com.aayu.avurveda.data

data class QuizOption(val label: String, val dosha: String)

data class QuizQuestion(
    val question: String,
    val subtitle: String,
    val options: List<QuizOption>
)

data class DoshaResult(
    val name: String,
    val tagline: String,
    val emoji: String,
    val description: String,
    val qualities: List<String>,
    val balanceTips: List<String>,
    val herbs: List<String>
)

object DoshaQuiz {

    val questions: List<QuizQuestion> = listOf(
        QuizQuestion(
            "How would you describe your body frame?",
            "Think about your natural build, not your current fitness.",
            listOf(
                QuizOption("Light and thin; I find it hard to gain weight", "Vata"),
                QuizOption("Medium and athletic; I build muscle fairly easily", "Pitta"),
                QuizOption("Solid and sturdy; I gain weight more easily", "Kapha")
            )
        ),
        QuizQuestion(
            "What is your skin usually like?",
            "Consider your skin through most of the year.",
            listOf(
                QuizOption("Dry, rough or cool to the touch", "Vata"),
                QuizOption("Warm, sensitive and prone to redness", "Pitta"),
                QuizOption("Soft, smooth and sometimes oily", "Kapha")
            )
        ),
        QuizQuestion(
            "How do you usually handle stress?",
            "There is no right answer — just what feels most familiar.",
            listOf(
                QuizOption("I feel anxious, scattered or overwhelmed", "Vata"),
                QuizOption("I feel irritable, impatient or critical", "Pitta"),
                QuizOption("I withdraw, feel heavy or avoid the issue", "Kapha")
            )
        ),
        QuizQuestion(
            "How is your appetite and digestion?",
            "Think about a typical week.",
            listOf(
                QuizOption("Variable — sometimes ravenous, sometimes forgetful", "Vata"),
                QuizOption("Strong and sharp; I get 'hangry' if I miss a meal", "Pitta"),
                QuizOption("Steady and slow; I can comfortably skip a meal", "Kapha")
            )
        ),
        QuizQuestion(
            "How do you sleep?",
            "Consider how you fall asleep and how you feel on waking.",
            listOf(
                QuizOption("Light sleeper; my mind races at night", "Vata"),
                QuizOption("Moderate sleep; I wake feeling warm and alert", "Pitta"),
                QuizOption("Deep, long sleep; I find mornings difficult", "Kapha")
            )
        ),
        QuizQuestion(
            "What best describes your energy pattern?",
            "Choose the pattern that feels most true for you.",
            listOf(
                QuizOption("Bursts of energy followed by fatigue", "Vata"),
                QuizOption("Intense, focused energy; I push until I burn out", "Pitta"),
                QuizOption("Slow to start, but steady and enduring", "Kapha")
            )
        ),
        QuizQuestion(
            "Which climate do you prefer?",
            "Notice how weather tends to affect your comfort.",
            listOf(
                QuizOption("Warm, sunny and humid weather", "Vata"),
                QuizOption("Cool, breezy and moderate weather", "Pitta"),
                QuizOption("Warm, dry and sunny weather", "Kapha")
            )
        ),
        QuizQuestion(
            "What are your thoughts like?",
            "Think about your natural mental style.",
            listOf(
                QuizOption("Quick, creative and easily distracted", "Vata"),
                QuizOption("Sharp, analytical and decisive", "Pitta"),
                QuizOption("Calm, steady and sometimes slow to change", "Kapha")
            )
        )
    )

    val results: Map<String, DoshaResult> = mapOf(
        "Vata" to DoshaResult(
            name = "Vata",
            tagline = "Air & space — the energy of movement",
            emoji = "🌬️",
            description = "Vata-dominant people are creative, quick-thinking and full of ideas. When balanced, you are lively, adaptable and inspired. When out of balance, Vata can bring anxiety, dryness, irregular digestion and scattered energy.",
            qualities = listOf("Light", "Dry", "Cool", "Mobile", "Creative", "Quick"),
            balanceTips = listOf(
                "Keep warm and stay nourished with cooked, grounding foods",
                "Follow a regular routine for meals, movement and sleep",
                "Favour sweet, sour and salty tastes in moderation",
                "Protect your energy with calm, unhurried transitions",
                "Try warm oil massage and slow, restorative yoga"
            ),
            herbs = listOf("Ashwagandha", "Brahmi", "Licorice", "Ginger")
        ),
        "Pitta" to DoshaResult(
            name = "Pitta",
            tagline = "Fire & water — the energy of transformation",
            emoji = "🔥",
            description = "Pitta-dominant people are focused, ambitious and sharp. In balance, you are confident, decisive and a natural leader. When out of balance, Pitta can show up as irritability, inflammation, acidity and overwork.",
            qualities = listOf("Hot", "Sharp", "Light", "Intense", "Focused", "Driven"),
            balanceTips = listOf(
                "Avoid skipping meals and overworking without breaks",
                "Favour cooling, fresh foods and sweet, bitter, astringent tastes",
                "Make time for play, rest and time in nature",
                "Avoid excessive heat, alcohol and intense midday sun",
                "Try cooling herbs like coriander and fennel"
            ),
            herbs = listOf("Coriander", "Fennel", "Amla", "Turmeric")
        ),
        "Kapha" to DoshaResult(
            name = "Kapha",
            tagline = "Earth & water — the energy of structure",
            emoji = "🌊",
            description = "Kapha-dominant people are calm, loving and dependable. In balance, you are patient, nurturing and steady. When out of balance, Kapha can lead to sluggishness, heaviness, congestion and resistance to change.",
            qualities = listOf("Heavy", "Cool", "Moist", "Steady", "Patient", "Nourishing"),
            balanceTips = listOf(
                "Wake early and move your body daily",
                "Favour warm, light, spicy and dry foods",
                "Avoid heavy, oily and overly sweet meals",
                "Seek variety, stimulation and new experiences",
                "Try dry brushing, brisk walks and invigorating breathwork"
            ),
            herbs = listOf("Tulsi", "Ginger", "Triphala", "Turmeric")
        )
    )

    fun calculate(answers: Map<Int, String>): DoshaResult {
        val counts = mapOf("Vata" to 0, "Pitta" to 0, "Kapha" to 0).toMutableMap()
        answers.values.forEach { dosha ->
            counts[dosha] = (counts[dosha] ?: 0) + 1
        }
        val dominant = counts.maxByOrNull { it.value }?.key ?: "Vata"
        return results[dominant]!!
    }
}
