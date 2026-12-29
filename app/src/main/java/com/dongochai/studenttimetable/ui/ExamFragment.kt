package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.dongochai.studenttimetable.adapter.ExamAdapter
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.DialogAddExamBinding
import com.dongochai.studenttimetable.databinding.FragmentExamBinding
import com.dongochai.studenttimetable.model.ExamItem
import java.util.UUID

class ExamFragment : Fragment() {

    private var _binding: FragmentExamBinding? = null
    private val binding get() = _binding!!

    private lateinit var storage: TimetableStorage
    private lateinit var adapter: ExamAdapter
    private var exams = mutableListOf<ExamItem>()

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentExamBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())
        exams = storage.exams.toMutableList()

        adapter = ExamAdapter(object : ExamAdapter.OnExamActionListener {
            override fun onToggleCompleted(item: ExamItem) {
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }

            override fun onDeleteExam(item: ExamItem) {
                exams.removeAll { it.id == item.id }
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }
        })

        binding.rvExams.layoutManager = LinearLayoutManager(requireContext())
        binding.rvExams.adapter = adapter
        adapter.submitList(exams.sortedBy { it.examDate })

        binding.fabAddExam.setOnClickListener { showAddExamDialog() }
    }

    private fun showAddExamDialog() {
        val dialogBinding = DialogAddExamBinding.inflate(layoutInflater)
        AlertDialog.Builder(requireContext())
            .setTitle("Thêm lịch thi / kiểm tra")
            .setView(dialogBinding.root)
            .setPositiveButton("Lưu") { _, _ ->
                val subject = dialogBinding.etExamSubject.text.toString().trim()
                val date = dialogBinding.etExamDate.text.toString().trim().ifEmpty { "2027-01-20" }
                val time = dialogBinding.etExamTime.text.toString().trim().ifEmpty { "07:30" }
                val room = dialogBinding.etExamRoom.text.toString().trim().ifEmpty { "A2-304" }
                val duration = dialogBinding.etExamDuration.text.toString().toIntOrNull() ?: 60

                if (subject.isEmpty()) {
                    Toast.makeText(requireContext(), "Vui lòng nhập môn thi", Toast.LENGTH_SHORT).show()
                    return@setPositiveButton
                }

                val item = ExamItem(
                    UUID.randomUUID().toString(),
                    subject,
                    "",
                    "midterm",
                    date,
                    time,
                    duration,
                    room,
                    "Trực tiếp",
                    true,
                    false
                )

                exams.add(item)
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }
            .setNegativeButton("Hủy", null)
            .show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
