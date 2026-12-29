package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.databinding.FragmentAuthorBinding

/**
 * Trang hiển thị thông tin tác giả & mô tả dự án.
 * Tác giả: Đỗ Ngọc Hải | MSSV: K235480106019 | Lớp: K59KTP.K01
 */
class AuthorFragment : Fragment() {

    private var _binding: FragmentAuthorBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentAuthorBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.tvAuthorName.text = "Đỗ Ngọc Hải"
        binding.tvStudentId.text = "MSSV: K235480106019"
        binding.tvClassName.text = "Lớp: K59KTP.K01"
        binding.tvCourseName.text = "Học phần: Phát triển ứng dụng trên thiết bị di động"
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
