package com.aayu.avurveda.data

object HerbRepository {
    val herbs: List<Herb> = listOf(
        Herb(
            name = "Tulsi (Holy Basil)",
            scientificName = "Ocimum tenuiflorum",
            shortDescription = "The queen of herbs, revered for immunity and respiratory health.",
            benefits = listOf(
                "Boosts immunity and fights infections",
                "Supports respiratory health and relieves cough",
                "Reduces stress and promotes mental clarity",
                "Rich in antioxidants"
            ),
            usage = "Chew 2-3 fresh leaves daily on an empty stomach, or brew as a warm tulsi tea. Can also be taken as juice with honey.",
            emoji = "🌿"
        ),
        Herb(
            name = "Ashwagandha",
            scientificName = "Withania somnifera",
            shortDescription = "A powerful adaptogen that helps the body manage stress.",
            benefits = listOf(
                "Reduces stress and anxiety",
                "Improves energy and stamina",
                "Supports healthy sleep",
                "Enhances strength and vitality"
            ),
            usage = "Take 1/2 teaspoon of ashwagandha powder with warm milk before bedtime, or as directed by an Ayurvedic practitioner.",
            emoji = "🌱"
        ),
        Herb(
            name = "Turmeric (Haldi)",
            scientificName = "Curcuma longa",
            shortDescription = "Golden spice with strong anti-inflammatory properties.",
            benefits = listOf(
                "Powerful anti-inflammatory and antioxidant",
                "Supports joint health",
                "Aids digestion and liver function",
                "Promotes healthy skin"
            ),
            usage = "Add 1/2 teaspoon to warm milk (golden milk) or include in daily cooking. Combine with a pinch of black pepper for better absorption.",
            emoji = "🟡"
        ),
        Herb(
            name = "Amla (Indian Gooseberry)",
            scientificName = "Phyllanthus emblica",
            shortDescription = "A vitamin C powerhouse for rejuvenation and immunity.",
            benefits = listOf(
                "Extremely rich in Vitamin C",
                "Strengthens hair and improves skin",
                "Supports digestion and metabolism",
                "Boosts immunity and eye health"
            ),
            usage = "Consume fresh amla, amla juice (20ml diluted in water) in the morning, or 1 teaspoon amla powder with honey.",
            emoji = "🍈"
        ),
        Herb(
            name = "Neem",
            scientificName = "Azadirachta indica",
            shortDescription = "A natural purifier known for skin and blood cleansing.",
            benefits = listOf(
                "Purifies blood and supports clear skin",
                "Natural antibacterial and antifungal properties",
                "Supports oral health",
                "Helps maintain healthy blood sugar levels"
            ),
            usage = "Use neem leaves in bath water, apply neem paste on skin, or take neem capsules as advised. Neem twigs can be used for oral care.",
            emoji = "🍃"
        ),
        Herb(
            name = "Ginger (Adrak)",
            scientificName = "Zingiber officinale",
            shortDescription = "A warming herb that kindles digestion and relieves nausea.",
            benefits = listOf(
                "Improves digestion and appetite",
                "Relieves nausea and cold symptoms",
                "Reduces inflammation",
                "Supports circulation and warmth"
            ),
            usage = "Sip fresh ginger tea with honey and lemon, or add grated ginger to meals and herbal decoctions.",
            emoji = "🫚"
        ),
        Herb(
            name = "Brahmi",
            scientificName = "Bacopa monnieri",
            shortDescription = "A renowned brain tonic for memory and calmness.",
            benefits = listOf(
                "Enhances memory and concentration",
                "Calms the mind and reduces anxiety",
                "Supports nervous system health",
                "Promotes restful sleep"
            ),
            usage = "Take brahmi powder (1/4 teaspoon) with warm water or ghee, or consume as brahmi tea. Use under guidance for best results.",
            emoji = "🧠"
        ),
        Herb(
            name = "Triphala",
            scientificName = "Three-fruit blend",
            shortDescription = "A classic Ayurvedic blend for gentle detox and digestion.",
            benefits = listOf(
                "Supports healthy digestion and regularity",
                "Gentle detoxification",
                "Rich in antioxidants",
                "Supports eye and skin health"
            ),
            usage = "Take 1/2 teaspoon triphala powder with warm water before bed. It is commonly used as a gentle daily cleanser.",
            emoji = "🌸"
        ),
        Herb(
            name = "Aloe Vera",
            scientificName = "Aloe barbadensis miller",
            shortDescription = "A soothing plant for skin, digestion, and cooling.",
            benefits = listOf(
                "Soothes skin and supports healing",
                "Aids digestion and gut comfort",
                "Cooling effect on the body",
                "Supports hydration"
            ),
            usage = "Apply fresh gel on skin for soothing. Consume 15-20ml aloe vera juice diluted in water on an empty stomach (occasionally, as advised).",
            emoji = "🪴"
        ),
        Herb(
            name = "Cumin (Jeera)",
            scientificName = "Cuminum cyminum",
            shortDescription = "A common kitchen spice that supports digestion and metabolism.",
            benefits = listOf(
                "Stimulates digestion and reduces bloating",
                "Rich in iron",
                "Supports metabolism",
                "Adds warmth and flavor to food"
            ),
            usage = "Use in daily cooking, or drink jeera water (soak 1 tsp cumin overnight, boil and sip warm) in the morning.",
            emoji = "🌾"
        )
    )

    fun getByName(name: String): Herb? = herbs.find { it.name == name }
}
