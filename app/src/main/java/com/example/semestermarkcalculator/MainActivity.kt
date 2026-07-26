package com.example.semestermarkcalculator

import android.content.Context
import android.os.Bundle
import android.view.View
import android.view.inputmethod.InputMethodManager
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.example.semestermarkcalculator.databinding.ActivityMainBinding
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnCalculate.setOnClickListener {
            calculateMark()
        }

        binding.btnReset.setOnClickListener {
            resetFields()
        }
    }

    private fun calculateMark() {
        val a1Str = binding.editA1.text.toString()
        val a2Str = binding.editA2.text.toString()
        val t1Str = binding.editT1.text.toString()
        val t2Str = binding.editT2.text.toString()
        val examStr = binding.editExam.text.toString()

        if (a1Str.isEmpty() || a2Str.isEmpty() || t1Str.isEmpty() || t2Str.isEmpty() || examStr.isEmpty()) {
            Toast.makeText(this, "Please fill in all marks", Toast.LENGTH_SHORT).show()
            return
        }

        val a1 = a1Str.toDoubleOrNull() ?: 0.0
        val a2 = a2Str.toDoubleOrNull() ?: 0.0
        val t1 = t1Str.toDoubleOrNull() ?: 0.0
        val t2 = t2Str.toDoubleOrNull() ?: 0.0
        val exam = examStr.toDoubleOrNull() ?: 0.0

        if (a1 > 100 || a2 > 100 || t1 > 100 || t2 > 100 || exam > 100) {
            Toast.makeText(this, "Marks must be between 0 and 100", Toast.LENGTH_SHORT).show()
            return
        }

        val total = (a1 * 0.1) + (a2 * 0.1) + (t1 * 0.2) + (t2 * 0.2) + (exam * 0.4)
        val percentage = Math.round(total * 100) / 100.0

        displayResult(percentage)
        hideKeyboard()
    }

    private fun displayResult(percentage: Double) {
        binding.txtFinalMark.text = String.format(Locale.getDefault(), "%.1f%%", percentage)

        val (grade, isPass) = when {
            percentage >= 75 -> "Distinction" to true
            percentage >= 60 -> "Merit" to true
            percentage >= 50 -> "Pass" to true
            else -> "Fail" to false
        }

        binding.txtGrade.text = grade
        binding.txtStatus.text = if (isPass) "Pass" else "Fail"

        if (isPass) {
            binding.txtGrade.setTextColor(ContextCompat.getColor(this, R.color.purple_accent))
            binding.txtStatus.setTextColor(ContextCompat.getColor(this, R.color.purple_accent))
            binding.txtStatus.setBackgroundColor(ContextCompat.getColor(this, R.color.purple_light))
        } else {
            binding.txtGrade.setTextColor(ContextCompat.getColor(this, R.color.error_red))
            binding.txtStatus.setTextColor(ContextCompat.getColor(this, R.color.error_red))
            binding.txtStatus.setBackgroundColor(ContextCompat.getColor(this, R.color.red_light))
        }

        binding.cardResult.visibility = View.VISIBLE
    }

    private fun resetFields() {
        binding.editA1.text?.clear()
        binding.editA2.text?.clear()
        binding.editT1.text?.clear()
        binding.editT2.text?.clear()
        binding.editExam.text?.clear()
        binding.cardResult.visibility = View.GONE
    }

    private fun hideKeyboard() {
        val imm = getSystemService(Context.INPUT_METHOD_SERVICE) as InputMethodManager
        imm.hideSoftInputFromWindow(binding.root.windowToken, 0)
    }
}
