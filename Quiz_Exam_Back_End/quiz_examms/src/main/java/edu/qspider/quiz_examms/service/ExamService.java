package edu.qspider.quiz_examms.service;

import java.util.List;

import edu.qspider.quiz_examms.dto.ExamDto;
import edu.qspider.quiz_examms.exception.ExamException;

public interface ExamService {
	ExamDto addExam(ExamDto exam)throws ExamException;
	void removeExam(Long id)throws ExamException;
	ExamDto updateExam(ExamDto exam)throws ExamException;
	ExamDto getExamById(Long id)throws ExamException;
	List<ExamDto> getAllExams();
}
