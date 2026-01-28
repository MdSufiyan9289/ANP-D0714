package edu.qspider.quiz_question.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;


import edu.qspider.quiz_question.entity.Question;
import edu.qspider.quiz_question.exception.QuestionException;

public interface QuestionRepo extends JpaRepository<Question,Long> {
	Boolean existsByQuestion(String question) throws QuestionException;
	List<Question> findByExamId(Long id) throws QuestionException;
	void deleteByExamId(Long examId)throws QuestionException;
}
