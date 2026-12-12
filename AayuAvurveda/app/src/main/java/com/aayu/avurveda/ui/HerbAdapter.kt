package com.aayu.avurveda.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.aayu.avurveda.R
import com.aayu.avurveda.data.Herb

class HerbAdapter(
    private var items: List<Herb>,
    private val favorites: Set<String>,
    private val onClick: (Herb) -> Unit,
    private val onFavorite: (Herb) -> Boolean
) : RecyclerView.Adapter<HerbAdapter.HerbViewHolder>() {

    private var favoriteSet: MutableSet<String> = favorites.toMutableSet()

    class HerbViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val emoji: TextView = itemView.findViewById(R.id.herbEmoji)
        val name: TextView = itemView.findViewById(R.id.herbName)
        val scientific: TextView = itemView.findViewById(R.id.herbScientific)
        val desc: TextView = itemView.findViewById(R.id.herbShortDesc)
        val category: TextView = itemView.findViewById(R.id.herbCategory)
        val favorite: ImageView = itemView.findViewById(R.id.herbFavorite)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): HerbViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_herb, parent, false)
        return HerbViewHolder(view)
    }

    override fun onBindViewHolder(holder: HerbViewHolder, position: Int) {
        val herb = items[position]
        holder.emoji.text = herb.emoji
        holder.name.text = herb.name
        holder.scientific.text = herb.scientificName
        holder.desc.text = herb.shortDescription
        holder.category.text = herb.category.uppercase()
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

    fun update(newItems: List<Herb>) {
        items = newItems
        notifyDataSetChanged()
    }

    fun refreshFavorites(newFavorites: Set<String>) {
        favoriteSet = newFavorites.toMutableSet()
        notifyDataSetChanged()
    }
}
