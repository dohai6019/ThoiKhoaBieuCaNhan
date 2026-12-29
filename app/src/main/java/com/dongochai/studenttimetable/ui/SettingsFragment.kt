package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.FragmentSettingsBinding

class SettingsFragment : Fragment() {

    private var _binding: FragmentSettingsBinding? = null
    private val binding get() = _binding!!
    private lateinit var storage: TimetableStorage

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentSettingsBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())

        binding.switchDarkMode.isChecked = storage.isDarkMode
        binding.switchDarkMode.setOnCheckedChangeListener { _, isChecked ->
            storage.isDarkMode = isChecked
            requireActivity().recreate()
        }

        binding.btnThemeCobalt.setOnClickListener { applyAccent("cobalt") }
        binding.btnThemeEmerald.setOnClickListener { applyAccent("emerald") }
        binding.btnThemeViolet.setOnClickListener { applyAccent("violet") }
        binding.btnThemeAmber.setOnClickListener { applyAccent("amber") }

        binding.etDefaultReminder.setText(storage.defaultReminderMinutes.toString())
        binding.btnSaveReminder.setOnClickListener {
            val minutes = binding.etDefaultReminder.text.toString().toIntOrNull() ?: 15
            storage.defaultReminderMinutes = minutes
            Toast.makeText(
                requireContext(),
                "Đã lưu nhắc lịch mặc định: trước $minutes phút",
                Toast.LENGTH_SHORT
            ).show()
        }
    }

    private fun applyAccent(themeKey: String) {
        storage.accentTheme = themeKey
        requireActivity().recreate()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
