package com.aayu.avurveda.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.aayu.avurveda.R
import com.aayu.avurveda.data.Herb

class FeaturedHerbAdapter(
    private val items: List<Herb>,
    favorites: Set<String>,
    private val onClick: (Herb) -> Unit,
    private val onFavorite: (Herb) -> Boolean
) : RecyclerView.Adapter<FeaturedHerbAdapter.ViewHolder>() {

    private val favoriteSet: MutableSet<String> = favorites.toMutableSet()

    class ViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val emoji: TextView = view.findViewById(R.id.featuredEmoji)
        val name: TextView = view.findViewById(R.id.featuredName)
        val scientific: TextView = view.findViewById(R.id.featuredScientific)
        val desc: TextView = view.findViewById(R.id.featuredDesc)
        val favorite: ImageView = view.findViewById(R.id.featuredFavorite)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_featured_herb, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val herb = items[position]
        holder.emoji.text = herb.emoji
        holder.name.text = herb.name
        holder.scientific.text = herb.scientificName
        holder.desc.text = herb.shortDescription
        holder.favorite.setImageResource(
            if (herb.name in favoriteSet) R.drawable.ic_heart_filled else R.drawable.ic_heart
        )
        holder.itemView.setOnClickListener { onClick(herb) }
        holder.favorite.setOnClickListener {
            val nowFavorite = onFavorite(herb)
            if (nowFavorite) favoriteSet.add(herb.name) else favoriteSet.remove(herb.name)
            notifyItemChanged(holder.bindingAdapterPosition)
        }
    }

    override fun getItemCount(): Int = items.size

    fun refreshFavorites(newFavorites: Set<String>) {
        favoriteSet.clear()
        favoriteSet.addAll(newFavorites)
        notifyDataSetChanged()
    }
}
