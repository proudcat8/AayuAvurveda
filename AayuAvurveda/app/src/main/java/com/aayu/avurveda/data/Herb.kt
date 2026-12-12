package com.aayu.avurveda.data

data class Herb(
    val name: String,
    val scientificName: String,
    val shortDescription: String,
    val benefits: List<String>,
    val usage: String,
    val emoji: String
)
