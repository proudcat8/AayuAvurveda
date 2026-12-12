package com.aayu.avurveda.ui

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.aayu.avurveda.R
import com.aayu.avurveda.data.Herb

class HerbAdapter(
    private var items: List<Herb>,
    private val onClick: (Herb) -> Unit
) : RecyclerView.Adapter<HerbAdapter.HerbViewHolder>() {

    class HerbViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val emoji: TextView = itemView.findViewById(R.id.herbEmoji)
        val name: TextView = itemView.findViewById(R.id.herbName)
        val scientific: TextView = itemView.findViewById(R.id.herbScientific)
        val desc: TextView = itemView.findViewById(R.id.herbShortDesc)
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
        holder.itemView.setOnClickListener { onClick(herb) }
    }

    override fun getItemCount(): Int = items.size

    fun update(newItems: List<Herb>) {
        items = newItems
        notifyDataSetChanged()
    }
}
