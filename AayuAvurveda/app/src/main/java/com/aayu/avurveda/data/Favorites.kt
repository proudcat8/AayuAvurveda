package com.aayu.avurveda.data

import android.content.Context

class Favorites(context: Context) {

    private val prefs = context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun all(): Set<String> = prefs.getStringSet(KEY, emptySet())?.toSet() ?: emptySet()

    fun contains(name: String): Boolean = name in all()

    fun toggle(name: String): Boolean {
        val current = all().toMutableSet()
        val nowFavorite = if (current.contains(name)) {
            current.remove(name)
            false
        } else {
            current.add(name)
            true
        }
        prefs.edit().putStringSet(KEY, current).apply()
        return nowFavorite
    }

    private companion object {
        const val PREFS = "aayu_favorites"
        const val KEY = "favorite_herbs"
    }
}
