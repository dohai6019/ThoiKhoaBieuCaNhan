package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.dongochai.studenttimetable.adapter.ScheduleAdapter
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.DialogAddScheduleBinding
import com.dongochai.studenttimetable.databinding.FragmentScheduleBinding
import com.dongochai.studenttimetable.model.ScheduleItem
import com.dongochai.studenttimetable.util.AlarmHelper
import java.util.UUID

class ScheduleFragment : Fragment() {

    private var _binding: FragmentScheduleBinding? = null
    private val binding get() = _binding!!

    private lateinit var storage: TimetableStorage
    private lateinit var adapter: ScheduleAdapter
    private var selectedDay: Int = 2 // Mặc định Thứ 2
    private var allSchedules = mutableListOf<ScheduleItem>()

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentScheduleBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())
        allSchedules = storage.schedules.toMutableList()

        adapter = ScheduleAdapter(
            onToggleReminder = { item ->
                storage.saveSchedules(allSchedules)
                AlarmHelper.scheduleClassReminder(requireContext(), item)
            },
            onDelete = { item ->
                allSchedules.removeAll { it.id == item.id }
                storage.saveSchedules(allSchedules)
                AlarmHelper.cancelClassReminder(requireContext(), item.id)
                refreshDayList()
            }
        )

        binding.rvSchedules.layoutManager = LinearLayoutManager(requireContext())
        binding.rvSchedules.adapter = adapter

        binding.dayChipGroup.setOnCheckedStateChangeListener { _, checkedIds ->
            selectedDay = when (checkedIds.firstOrNull()) {
                binding.chipMon.id -> 2
                binding.chipTue.id -> 3
                binding.chipWed.id -> 4
                binding.chipThu.id -> 5
                binding.chipFri.id -> 6
                binding.chipSat.id -> 7
                binding.chipSun.id -> 8
                else -> 2
            }
            refreshDayList()
        }

        binding.fabAddSchedule.setOnClickListener { showAddDialog() }

        refreshDayList()
    }

    private fun refreshDayList() {
        val filtered = allSchedules.filter { it.dayOfWeek == selectedDay }
        adapter.submitList(filtered)
        binding.tvEmptyState.visibility = if (filtered.isEmpty()) View.VISIBLE else View.GONE
    }

    private fun showAddDialog() {
        val dialogBinding = DialogAddScheduleBinding.inflate(layoutInflater)
        dialogBinding.etReminderMin.setText(storage.defaultReminderMinutes.toString())

        AlertDialog.Builder(requireContext())
            .setTitle("Thêm lịch học mới")
            .setView(dialogBinding.root)
            .setPositiveButton("Lưu") { _, _ ->
                val subject = dialogBinding.etSubject.text.toString().trim()
                val code = dialogBinding.etCourseCode.text.toString().trim()
                val start = dialogBinding.etStartTime.text.toString().trim().ifEmpty { "07:30" }
                val end = dialogBinding.etEndTime.text.toString().trim().ifEmpty { "09:30" }
                val room = dialogBinding.etRoom.text.toString().trim().ifEmpty { "A1-101" }
                val lecturer = dialogBinding.etLecturer.text.toString().trim()
                val reminderMin = dialogBinding.etReminderMin.text.toString().toIntOrNull() ?: 15

                if (subject.isEmpty()) {
                    Toast.makeText(requireContext(), "Vui lòng nhập tên môn học", Toast.LENGTH_SHORT).show()
                    return@setPositiveButton
                }

                val newItem = ScheduleItem(
                    UUID.randomUUID().toString(),
                    subject,
                    code,
                    selectedDay,
                    start,
                    end,
                    room,
                    lecturer,
                    3,
                    true,
                    reminderMin,
                    ""
                )

                allSchedules.add(newItem)
                storage.saveSchedules(allSchedules)
                AlarmHelper.scheduleClassReminder(requireContext(), newItem)
                refreshDayList()
            }
            .setNegativeButton("Hủy", null)
            .show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
