package edu.qspider.quiz_question.service;

import java.util.List;

import edu.qspider.quiz_question.dto.QuestionDto;
import edu.qspider.quiz_question.exception.QuestionException;

public interface QuestionService {
    QuestionDto addQuestion(QuestionDto q) throws QuestionException;
    void removeQuestion(Long id) throws QuestionException;
    QuestionDto updateQuestion(QuestionDto q)throws QuestionException;
    List<QuestionDto> getQuestionsByExamId(Long examId)throws QuestionException;
    List<QuestionDto> getAllQuestions();
    QuestionDto getQuestionById(Long id)throws QuestionException;
    void removeAllByExamId(Long examId) throws QuestionException;
}
