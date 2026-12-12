package com.aayu.avurveda.data

data class RoutineBlock(
    val time: String,
    val title: String,
    val emoji: String,
    val body: String,
    val items: List<String>
)

data class LifestyleGuideline(
    val emoji: String,
    val title: String,
    val body: String
)

object LifestyleRepository {

    val routine: List<RoutineBlock> = listOf(
        RoutineBlock(
            time = "6:00 – 8:00 AM",
            title = "Morning ritual",
            emoji = "🌅",
            body = "Align with the rising sun and ease into the day without rushing.",
            items = listOf(
                "Wake around sunrise and take five slow breaths",
                "Drink a glass of warm water",
                "Scrape the tongue and rinse the mouth",
                "Spend 10–15 minutes on gentle yoga or stretching"
            )
        ),
        RoutineBlock(
            time = "8:00 – 11:00 AM",
            title = "Nourish & focus",
            emoji = "🍲",
            body = "A warm, light breakfast and a calm start to your most creative hours.",
            items = listOf(
                "Eat a warm, cooked breakfast suited to the season",
                "Avoid cold, sugary or heavy foods on an empty stomach",
                "Do your most demanding mental work before lunch",
                "Sip warm water through the morning"
            )
        ),
        RoutineBlock(
            time = "11:00 AM – 2:00 PM",
            title = "Main meal",
            emoji = "☀️",
            body = "The sun is highest and digestion is strongest — this is the best time for your largest meal.",
            items = listOf(
                "Make lunch your biggest, most nourishing meal",
                "Include all six tastes: sweet, sour, salty, pungent, bitter, astringent",
                "Sit and eat mindfully, without screens",
                "Take a short, gentle walk afterwards"
            )
        ),
        RoutineBlock(
            time = "2:00 – 6:00 PM",
            title = "Flow & hydrate",
            emoji = "🌿",
            body = "Energy naturally dips. Stay hydrated, move a little and keep tasks light.",
            items = listOf(
                "Drink room-temperature or warm water",
                "Take a 5-minute movement or breathing break",
                "Choose a light snack if hungry — fruit or a handful of nuts",
                "Avoid caffeine late in the afternoon"
            )
        ),
        RoutineBlock(
            time = "6:00 – 9:00 PM",
            title = "Wind down",
            emoji = "🌇",
            body = "Transition from doing to being. A light dinner and calm evening set up good sleep.",
            items = listOf(
                "Eat a light, early dinner before 8 PM",
                "Take a leisurely walk after dinner",
                "Dim the lights and reduce screen time",
                "Spend a few minutes journaling or reading"
            )
        ),
        RoutineBlock(
            time = "9:00 – 10:30 PM",
            title = "Rest deeply",
            emoji = "🌙",
            body = "Sleep is when the body repairs and the mind integrates the day.",
            items = listOf(
                "Aim to be in bed by 10–10:30 PM",
                "Try a warm foot massage with sesame oil",
                "Keep the bedroom cool, dark and quiet",
                "Practice gratitude or a short body scan before sleep"
            )
        )
    )

    val guidelines: List<LifestyleGuideline> = listOf(
        LifestyleGuideline(
            "🥗",
            "Eat fresh, seasonal food",
            "Favour warm, freshly cooked meals made from whole ingredients. Seasonal food naturally gives the body what it needs to adapt."
        ),
        LifestyleGuideline(
            "🕰️",
            "Keep regular meal times",
            "A steady routine trains digestion to work efficiently. Lunch should be the largest meal, eaten when digestive fire is strongest."
        ),
        LifestyleGuideline(
            "🧘",
            "Move and breathe daily",
            "Gentle yoga, walking and pranayama keep energy flowing. Choose movement that leaves you feeling refreshed, not depleted."
        ),
        LifestyleGuideline(
            "😴",
            "Prioritise sleep",
            "Sleep before 10:30 PM whenever possible. Consistent, restful sleep supports immunity, mood and metabolism."
        ),
        LifestyleGuideline(
            "💧",
            "Hydrate wisely",
            "Sip warm or room-temperature water through the day. Avoid drinking large amounts of cold water with meals."
        ),
        LifestyleGuideline(
            "🪷",
            "Make space for stillness",
            "Five minutes of meditation, gratitude or quiet reflection reduces stress and builds resilience."
        ),
        LifestyleGuideline(
            "📵",
            "Take digital pauses",
            "Step away from screens regularly. A quiet walk or a cup of tea without scrolling can reset the nervous system."
        ),
        LifestyleGuideline(
            "🤝",
            "Nurture connection",
            "Loving relationships and a supportive community are central to Ayurvedic wellbeing. Make time for people who lift you up."
        )
    )

}
