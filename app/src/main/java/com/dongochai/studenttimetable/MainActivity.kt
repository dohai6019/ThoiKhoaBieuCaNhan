package com.dongochai.studenttimetable

import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.app.AppCompatDelegate
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.ActivityMainBinding
import com.dongochai.studenttimetable.ui.AuthorFragment
import com.dongochai.studenttimetable.ui.ExamFragment
import com.dongochai.studenttimetable.ui.ScheduleFragment
import com.dongochai.studenttimetable.ui.SettingsFragment

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var storage: TimetableStorage

    override fun onCreate(savedInstanceState: Bundle?) {
        storage = TimetableStorage(this)
        applySavedTheme()
        super.onCreate(savedInstanceState)

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        requestNotificationPermissionIfNeeded()

        if (savedInstanceState == null) {
            replaceFragment(ScheduleFragment())
        }

        binding.bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_schedule -> {
                    replaceFragment(ScheduleFragment())
                    true
                }
                R.id.nav_exam -> {
                    replaceFragment(ExamFragment())
                    true
                }
                R.id.nav_settings -> {
                    replaceFragment(SettingsFragment())
                    true
                }
                R.id.nav_author -> {
                    replaceFragment(AuthorFragment())
                    true
                }
                else -> false
            }
        }
    }

    private fun applySavedTheme() {
        val mode = if (storage.isDarkMode) {
            AppCompatDelegate.MODE_NIGHT_YES
        } else {
            AppCompatDelegate.MODE_NIGHT_NO
        }
        AppCompatDelegate.setDefaultNightMode(mode)

        val themeRes = when (storage.accentTheme) {
            "emerald" -> R.style.Theme_StudentTimetable_Emerald
            "violet" -> R.style.Theme_StudentTimetable_Violet
            "amber" -> R.style.Theme_StudentTimetable_Amber
            "rose" -> R.style.Theme_StudentTimetable_Rose
            else -> R.style.Theme_StudentTimetable_Cobalt
        }
        setTheme(themeRes)
    }

    private fun replaceFragment(fragment: Fragment) {
        supportFragmentManager.beginTransaction()
            .replace(R.id.fragmentContainer, fragment)
            .commit()
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                ActivityCompat.requestPermissions(
                    this,
                    arrayOf(Manifest.permission.POST_NOTIFICATIONS),
                    100
                )
            }
        }
    }
}
