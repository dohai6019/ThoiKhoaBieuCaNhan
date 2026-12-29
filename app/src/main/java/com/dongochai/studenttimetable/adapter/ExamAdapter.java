package com.dongochai.studenttimetable.adapter;

import android.graphics.Paint;
import android.view.LayoutInflater;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.dongochai.studenttimetable.databinding.ItemExamBinding;
import com.dongochai.studenttimetable.model.ExamItem;

import java.util.ArrayList;
import java.util.List;

/**
 * Adapter Java hiển thị lịch thi và kiểm tra.
 */
public class ExamAdapter extends RecyclerView.Adapter<ExamAdapter.ExamViewHolder> {

    public interface OnExamActionListener {
        void onToggleCompleted(ExamItem item);
        void onDeleteExam(ExamItem item);
    }

    private final List<ExamItem> items = new ArrayList<>();
    private final OnExamActionListener listener;

    public ExamAdapter(OnExamActionListener listener) {
        this.listener = listener;
    }

    public void submitList(List<ExamItem> newItems) {
        items.clear();
        items.addAll(newItems);
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ExamViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        ItemExamBinding binding = ItemExamBinding.inflate(
                LayoutInflater.from(parent.getContext()),
                parent,
                false
        );
        return new ExamViewHolder(binding);
    }

    @Override
    public void onBindViewHolder(@NonNull ExamViewHolder holder, int position) {
        holder.bind(items.get(position));
    }

    @Override
    public int getItemCount() {
        return items.size();
    }

    class ExamViewHolder extends RecyclerView.ViewHolder {
        private final ItemExamBinding binding;

        ExamViewHolder(ItemExamBinding binding) {
            super(binding.getRoot());
            this.binding = binding;
        }

        void bind(ExamItem item) {
            binding.tvExamTitle.setText(item.getSubjectName());
            binding.tvExamMeta.setText(
                    item.getTypeLabel() + " · " + item.getExamDate() + " lúc " + item.getStartTime() +
                            " (" + item.getDurationMinutes() + " phút)"
            );
            binding.tvExamRoom.setText("Phòng " + item.getRoom() + " · " + item.getFormatNote());

            if (item.isCompleted()) {
                binding.tvExamTitle.setPaintFlags(binding.tvExamTitle.getPaintFlags() | Paint.STRIKE_THRU_TEXT_FLAG);
                binding.rootCard.setAlpha(0.65f);
            } else {
                binding.tvExamTitle.setPaintFlags(binding.tvExamTitle.getPaintFlags() & (~Paint.STRIKE_THRU_TEXT_FLAG));
                binding.rootCard.setAlpha(1.0f);
            }

            binding.cbDone.setOnCheckedChangeListener(null);
            binding.cbDone.setChecked(item.isCompleted());
            binding.cbDone.setOnCheckedChangeListener((buttonView, isChecked) -> {
                item.setCompleted(isChecked);
                listener.onToggleCompleted(item);
            });

            binding.btnDeleteExam.setOnClickListener(v -> listener.onDeleteExam(item));
        }
    }
}
