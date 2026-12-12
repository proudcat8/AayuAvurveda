package com.aayu.avurveda.data

data class Tip(val title: String, val body: String, val emoji: String)

object TipRepository {

    val tips: List<Tip> = listOf(
        Tip(
            "Start with warm water",
            "Begin your morning with a glass of warm water. It gently wakes up digestion and helps the body flush out overnight toxins.",
            "💧"
        ),
        Tip(
            "Eat your largest meal at midday",
            "Ayurveda considers midday, when the sun is highest, the time of strongest digestive fire. Make lunch your main meal and keep dinner light.",
            "☀️"
        ),
        Tip(
            "Temper your spices",
            "Warm cumin, coriander and fennel in a little ghee before cooking. This simple step makes meals easier to digest and brings out the aroma.",
            "🌶️"
        ),
        Tip(
            "Oil pulling",
            "Swish one tablespoon of sesame or coconut oil in your mouth for 5–10 minutes in the morning, then spit it out and rinse. A traditional oral-care ritual.",
            "🫗"
        ),
        Tip(
            "Self-massage (Abhyanga)",
            "A warm sesame-oil massage before bathing nourishes the skin, calms the nervous system and supports circulation. Work from the feet upward.",
            "🧴"
        ),
        Tip(
            "Eat mindfully",
            "Sit down, put your phone away and chew well. How you eat matters as much as what you eat. A calm meal is easier to digest.",
            "🍽️"
        ),
        Tip(
            "Golden milk at night",
            "Warm milk with a pinch of turmeric, black pepper and a little honey (added after cooling) is a comforting evening ritual for restful sleep.",
            "🥛"
        ),
        Tip(
            "Follow the sun",
            "Try to wake, eat and sleep in tune with daylight. A consistent daily rhythm is one of the most powerful foundations of balance.",
            "🌅"
        ),
        Tip(
            "Sip, don't gulp",
            "Take small sips of warm or room-temperature water through the day. Ice-cold drinks can dampen digestion and aggravate Kapha.",
            "🥤"
        ),
        Tip(
            "Take a pause before meals",
            "A few slow breaths before eating help shift the body into a rest-and-digest state. Gratitude is a lovely way to begin.",
            "🙏"
        ),
        Tip(
            "Walk after dinner",
            "A gentle 10–15 minute walk after dinner supports digestion and blood sugar balance. Keep it leisurely — not a workout.",
            "🚶"
        ),
        Tip(
            "Protect your sleep",
            "Aim to wind down by 10 pm. Dim the lights, put screens away and let the body settle. Quality sleep is natural medicine.",
            "🌙"
        ),
        Tip(
            "Use the six tastes",
            "A balanced meal includes sweet, sour, salty, pungent, bitter and astringent tastes. Each one supports a different aspect of digestion.",
            "🌈"
        ),
        Tip(
            "Breath is a bridge",
            "Five minutes of slow, mindful breathing can shift your nervous system from stress to calm. Try inhaling for four, exhaling for six.",
            "🌬️"
        ),
        Tip(
            "Seasonal eating is self-care",
            "Choose foods that grow in the current season. Nature offers exactly what the body needs to adapt to the weather.",
            "🥗"
        )
    )

    fun tipOfDay(): Tip {
        val day = java.util.Calendar.getInstance().get(java.util.Calendar.DAY_OF_YEAR)
        return tips[day % tips.size]
    }
}
