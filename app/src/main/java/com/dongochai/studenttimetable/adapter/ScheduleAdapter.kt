package com.dongochai.studenttimetable.adapter

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.dongochai.studenttimetable.databinding.ItemScheduleBinding
import com.dongochai.studenttimetable.model.ScheduleItem

class ScheduleAdapter(
    private val onToggleReminder: (ScheduleItem) -> Unit,
    private val onDelete: (ScheduleItem) -> Unit
) : RecyclerView.Adapter<ScheduleAdapter.ScheduleViewHolder>() {

    private val items = mutableListOf<ScheduleItem>()

    fun submitList(newItems: List<ScheduleItem>) {
        items.clear()
        items.addAll(newItems.sortedBy { it.startTime })
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ScheduleViewHolder {
        val binding = ItemScheduleBinding.inflate(
            LayoutInflater.from(parent.context),
            parent,
            false
        )
        return ScheduleViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ScheduleViewHolder, position: Int) {
        holder.bind(items[position])
    }

    override fun getItemCount(): Int = items.size

    inner class ScheduleViewHolder(
        private val binding: ItemScheduleBinding
    ) : RecyclerView.ViewHolder(binding.root) {

        fun bind(item: ScheduleItem) {
            binding.tvTimeRange.text = "${item.startTime} – ${item.endTime}"
            binding.tvSubjectName.text = item.subjectName
            binding.tvMeta.text = "${item.courseCode} · Phòng ${item.room} · ${item.credits} TC"
            binding.tvLecturer.text = item.lecturer
            binding.switchReminder.setOnCheckedChangeListener(null)
            binding.switchReminder.isChecked = item.isReminderEnabled
            binding.switchReminder.text = if (item.isReminderEnabled) {
                "Nhắc trước ${item.reminderMinutes} phút"
            } else {
                "Tắt nhắc lịch"
            }

            binding.switchReminder.setOnCheckedChangeListener { _, isChecked ->
                item.isReminderEnabled = isChecked
                onToggleReminder(item)
            }

            binding.btnDelete.setOnClickListener {
                onDelete(item)
            }
        }
    }
}
