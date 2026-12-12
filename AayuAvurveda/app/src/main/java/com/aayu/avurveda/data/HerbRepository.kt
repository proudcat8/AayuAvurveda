package com.aayu.avurveda.data

object HerbRepository {

    const val CATEGORY_ALL = "All"
    const val CATEGORY_FAVORITES = "Favorites"

    val categories = listOf(
        CATEGORY_ALL,
        "Immunity",
        "Digestion",
        "Stress & Sleep",
        "Skin & Hair",
        "Respiratory",
        "Vitality",
        "Heart"
    )

    val herbs: List<Herb> = listOf(
        Herb(
            name = "Tulsi",
            scientificName = "Ocimum tenuiflorum",
            shortDescription = "The queen of herbs, revered for immunity and respiratory health.",
            benefits = listOf(
                "Boosts immunity and helps the body fight infections",
                "Supports clear breathing and soothes coughs and colds",
                "Acts as an adaptogen to reduce everyday stress",
                "Rich in antioxidants and supports mental clarity"
            ),
            usage = "Chew 2–3 fresh leaves daily on an empty stomach, or brew 5–6 leaves in a cup of hot water for tulsi tea. Add honey once the tea has cooled slightly.",
            safety = "Generally safe for daily use. Avoid concentrated supplements during pregnancy or if you take blood-thinning medication — consult a practitioner.",
            emoji = "🌿",
            category = "Immunity",
            doshaEffect = "Balances Kapha and Vata; may increase Pitta in large amounts.",
            isFeatured = true
        ),
        Herb(
            name = "Ashwagandha",
            scientificName = "Withania somnifera",
            shortDescription = "A powerful adaptogen that helps the body manage stress and fatigue.",
            benefits = listOf(
                "Reduces stress and supports a calmer nervous system",
                "Improves energy, stamina and resilience",
                "Promotes deeper, more restful sleep",
                "Supports strength, muscle recovery and vitality"
            ),
            usage = "Take ½ teaspoon of ashwagandha powder with warm milk before bed, or use a standardised capsule as directed. A little ghee and honey can be added.",
            safety = "Avoid during pregnancy. May interact with thyroid medication, sedatives and blood-pressure medicine. Pause if you notice digestive discomfort.",
            emoji = "🌱",
            category = "Stress & Sleep",
            doshaEffect = "Best for Vata; can increase Kapha and Pitta if taken in excess.",
            isFeatured = true
        ),
        Herb(
            name = "Turmeric",
            scientificName = "Curcuma longa",
            shortDescription = "The golden spice with strong anti-inflammatory and antioxidant properties.",
            benefits = listOf(
                "Powerful anti-inflammatory and antioxidant support",
                "Supports joint comfort and mobility",
                "Aids digestion and healthy liver function",
                "Promotes clear, glowing skin"
            ),
            usage = "Add ½ teaspoon to warm milk with a pinch of black pepper for golden milk, or include it in daily cooking. Pair with a little fat for better absorption.",
            safety = "Avoid high-dose supplements if you have gallstones or take blood thinners. Culinary amounts are generally well tolerated.",
            emoji = "🟡",
            category = "Immunity",
            doshaEffect = "Pacifies Kapha and Vata; can be warming for Pitta.",
            isFeatured = true
        ),
        Herb(
            name = "Amla",
            scientificName = "Phyllanthus emblica",
            shortDescription = "A vitamin C powerhouse for immunity, hair and graceful ageing.",
            benefits = listOf(
                "Exceptionally rich in vitamin C and antioxidants",
                "Strengthens hair and supports healthy skin",
                "Supports digestion and nutrient absorption",
                "Boosts immunity and eye health"
            ),
            usage = "Enjoy one fresh amla, 20 ml amla juice diluted in water in the morning, or 1 teaspoon amla powder with honey.",
            safety = "Avoid taking amla supplements close to blood-thinning medication. Very high doses may cause digestive upset.",
            emoji = "🍈",
            category = "Immunity",
            doshaEffect = "Balances all three doshas; especially supportive for Pitta.",
            isFeatured = true
        ),
        Herb(
            name = "Neem",
            scientificName = "Azadirachta indica",
            shortDescription = "A natural purifier known for skin, blood and oral care.",
            benefits = listOf(
                "Purifies the blood and supports clear skin",
                "Naturally antibacterial and antifungal",
                "Supports healthy gums and oral hygiene",
                "Helps maintain healthy blood sugar levels"
            ),
            usage = "Use neem leaves in bath water, apply a neem paste to the skin, or use a soft neem twig for brushing. Supplements should be taken short-term and under guidance.",
            safety = "Avoid during pregnancy and while trying to conceive. Do not give neem oil to children orally. Consult a practitioner before using supplements.",
            emoji = "🍃",
            category = "Skin & Hair",
            doshaEffect = "Reduces Pitta and Kapha; can be drying for Vata.",
            isFeatured = false
        ),
        Herb(
            name = "Ginger",
            scientificName = "Zingiber officinale",
            shortDescription = "A warming kitchen herb that kindles digestion and eases nausea.",
            benefits = listOf(
                "Improves digestion and stimulates appetite",
                "Relieves nausea, motion sickness and cold symptoms",
                "Reduces inflammation and supports circulation",
                "Adds warmth and comfort on cool days"
            ),
            usage = "Sip fresh ginger tea with honey and lemon, or add grated ginger to dals, vegetables and herbal decoctions. A thin slice with rock salt before meals kindles agni.",
            safety = "Use moderately if you have acid reflux or a Pitta imbalance. High doses may interact with blood thinners.",
            emoji = "🫚",
            category = "Digestion",
            doshaEffect = "Balances Vata and Kapha; can aggravate Pitta.",
            isFeatured = true
        ),
        Herb(
            name = "Brahmi",
            scientificName = "Bacopa monnieri",
            shortDescription = "A renowned brain tonic for memory, focus and calmness.",
            benefits = listOf(
                "Enhances memory, focus and concentration",
                "Calms the mind and reduces anxiety",
                "Supports nervous-system health",
                "Promotes restful sleep and mental clarity"
            ),
            usage = "Take ¼ teaspoon of brahmi powder with warm water or a little ghee, or drink as a light tea. It can also be massaged into the scalp with coconut oil.",
            safety = "May cause mild digestive upset at high doses. Avoid excessive use during pregnancy. Discuss with a practitioner if you take medication for anxiety or thyroid.",
            emoji = "🧠",
            category = "Stress & Sleep",
            doshaEffect = "Pacifies Pitta and Kapha; best for Vata when paired with warming herbs.",
            isFeatured = true
        ),
        Herb(
            name = "Triphala",
            scientificName = "Three-fruit blend",
            shortDescription = "A classic Ayurvedic blend for gentle detox and digestive regularity.",
            benefits = listOf(
                "Supports healthy digestion and regularity",
                "Provides gentle detoxification",
                "Rich in vitamin C and polyphenols",
                "Supports eye and skin health"
            ),
            usage = "Take ½ teaspoon of triphala powder with warm water before bed, or as capsules according to the label. Start with a small amount.",
            safety = "Avoid during acute diarrhoea or pregnancy. Do not take for long periods without guidance. May interact with diabetes and blood-thinning medication.",
            emoji = "🌸",
            category = "Digestion",
            doshaEffect = "Balances all three doshas, especially helpful for Kapha.",
            isFeatured = false
        ),
        Herb(
            name = "Aloe Vera",
            scientificName = "Aloe barbadensis miller",
            shortDescription = "A soothing plant for skin, digestion and cooling relief.",
            benefits = listOf(
                "Soothes the skin and supports natural healing",
                "Aids digestion and gut comfort",
                "Provides a cooling effect in summer",
                "Helps maintain healthy hydration"
            ),
            usage = "Apply fresh gel to minor burns and dry skin. For internal use, take 15–20 ml of food-grade aloe juice diluted in water occasionally, not daily.",
            safety = "Latex from the leaf skin is a strong laxative — avoid it. Do not use aloe internally during pregnancy or if you have kidney problems.",
            emoji = "🪴",
            category = "Skin & Hair",
            doshaEffect = "Cooling for Pitta; lubricating for Vata; may increase Kapha.",
            isFeatured = false
        ),
        Herb(
            name = "Cumin",
            scientificName = "Cuminum cyminum",
            shortDescription = "A humble kitchen spice that supports digestion and metabolism.",
            benefits = listOf(
                "Stimulates digestion and reduces bloating",
                "Supports healthy metabolism",
                "A good plant source of iron",
                "Adds warm, earthy flavour to food"
            ),
            usage = "Temper whole cumin seeds in ghee at the start of cooking, or drink warm jeera water made from 1 teaspoon of soaked seeds.",
            safety = "Generally safe in culinary amounts. Avoid medicinal doses during pregnancy without guidance.",
            emoji = "🌾",
            category = "Digestion",
            doshaEffect = "Balances Vata and Kapha; can heat Pitta if overused.",
            isFeatured = false
        ),
        Herb(
            name = "Coriander",
            scientificName = "Coriandrum sativum",
            shortDescription = "A cooling digestive herb and gentle natural diuretic.",
            benefits = listOf(
                "Cools the body and calms excess heat",
                "Supports digestion and reduces bloating",
                "Helps maintain healthy blood sugar levels",
                "Adds fresh flavour and aroma to meals"
            ),
            usage = "Use fresh leaves and ground seeds in cooking. For a cooling tea, steep 1 teaspoon of crushed coriander seeds in hot water.",
            safety = "Generally safe in food amounts. Use moderate amounts during pregnancy and avoid concentrated seed extracts.",
            emoji = "🌱",
            category = "Digestion",
            doshaEffect = "Pacifies Pitta; may be drying for Vata in excess.",
            isFeatured = false
        ),
        Herb(
            name = "Fennel",
            scientificName = "Foeniculum vulgare",
            shortDescription = "A gentle after-meal herb for freshness and comfortable digestion.",
            benefits = listOf(
                "Relieves bloating and gas after meals",
                "Freshens the breath naturally",
                "Supports digestion and gut comfort",
                "Gentle enough for everyday use"
            ),
            usage = "Chew ½ teaspoon of fennel seeds after meals, or sip fennel tea between meals. Combine with cumin and coriander for a classic digestive tea.",
            safety = "Generally safe. Avoid large amounts if you are allergic to celery or carrots, or during pregnancy without guidance.",
            emoji = "🌿",
            category = "Digestion",
            doshaEffect = "Balances all three doshas; especially calming for Pitta.",
            isFeatured = false
        ),
        Herb(
            name = "Shatavari",
            scientificName = "Asparagus racemosus",
            shortDescription = "A nourishing tonic for vitality and women's wellness.",
            benefits = listOf(
                "Supports women's reproductive health",
                "Nourishes and rejuvenates the body",
                "Supports lactation when used under guidance",
                "Calms the mind and supports healthy energy"
            ),
            usage = "Take ½ teaspoon of shatavari powder with warm milk at night, or use a standardised tablet as advised.",
            safety = "Avoid if you are allergic to asparagus. Discuss with a practitioner if you have hormone-sensitive conditions or during pregnancy.",
            emoji = "🌾",
            category = "Vitality",
            doshaEffect = "Pacifies Vata and Pitta; can increase Kapha.",
            isFeatured = false
        ),
        Herb(
            name = "Licorice",
            scientificName = "Glycyrrhiza glabra",
            shortDescription = "A sweet, soothing root for the throat and respiratory system.",
            benefits = listOf(
                "Soothes sore throats and coughs",
                "Supports clear breathing",
                "Aids digestion and comfort",
                "Has a naturally sweet taste"
            ),
            usage = "Use as a tea (¼ teaspoon of root in hot water) or as directed in herbal blends. Do not use daily for long periods.",
            safety = "Avoid if you have high blood pressure, heart disease, kidney problems or low potassium. Not for long-term or high-dose use without medical advice.",
            emoji = "🍭",
            category = "Respiratory",
            doshaEffect = "Pacifies Vata and Pitta; may increase Kapha.",
            isFeatured = false
        ),
        Herb(
            name = "Cardamom",
            scientificName = "Elettaria cardamomum",
            shortDescription = "A fragrant spice that refreshes the breath and cools digestion.",
            benefits = listOf(
                "Supports digestion and reduces bloating",
                "Freshens the breath",
                "Pairs well with tea and warm milk",
                "Adds a soothing aroma to meals"
            ),
            usage = "Crush 1–2 pods into tea, coffee or warm milk, or add to rice and desserts. Chew a pod after meals for freshness.",
            safety = "Generally safe in culinary amounts. Avoid large medicinal doses during pregnancy without guidance.",
            emoji = "🌰",
            category = "Digestion",
            doshaEffect = "Balances Kapha and Vata; gentle for Pitta.",
            isFeatured = false
        ),
        Herb(
            name = "Saffron",
            scientificName = "Crocus sativus",
            shortDescription = "A precious spice for mood, radiance and reproductive wellbeing.",
            benefits = listOf(
                "Supports a positive mood and emotional balance",
                "Promotes healthy, radiant skin",
                "Supports healthy circulation",
                "Traditional tonic for reproductive health"
            ),
            usage = "Add 2–3 strands to warm milk or dessert. A little goes a long way. Avoid exceeding a small pinch per day.",
            safety = "Avoid high doses during pregnancy. Saffron is potent — use only tiny amounts. Consult a practitioner before using it medicinally.",
            emoji = "🌸",
            category = "Vitality",
            doshaEffect = "Balances all three doshas in small amounts; increases heat in excess.",
            isFeatured = false
        )
    )

    val featured: List<Herb> = herbs.filter { it.isFeatured }

    fun getByName(name: String): Herb? = herbs.find { it.name == name }

    fun search(query: String, category: String = CATEGORY_ALL, favorites: Set<String> = emptySet()): List<Herb> {
        val q = query.trim().lowercase()
        return herbs.filter { herb ->
            val matchesQuery = q.isEmpty() ||
                herb.name.lowercase().contains(q) ||
                herb.scientificName.lowercase().contains(q) ||
                herb.shortDescription.lowercase().contains(q) ||
                herb.benefits.any { it.lowercase().contains(q) }
            val matchesCategory = when (category) {
                CATEGORY_ALL -> true
                CATEGORY_FAVORITES -> herb.name in favorites
                else -> herb.category == category
            }
            matchesQuery && matchesCategory
        }
    }
}
