package edu.qspider.quiz_examms.repository;

import org.springframework.data.repository.CrudRepository;

import edu.qspider.quiz_examms.entity.Exam;
import edu.qspider.quiz_examms.exception.ExamException;

public interface ExamRepo extends CrudRepository<Exam,Long> {
    Boolean existsByTitle(String title) throws ExamException;
}
