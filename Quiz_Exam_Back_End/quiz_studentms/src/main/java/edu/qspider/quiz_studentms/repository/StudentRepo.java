package edu.qspider.quiz_studentms.repository;

import org.springframework.data.repository.CrudRepository;

import edu.qspider.quiz_studentms.entity.Student;
import edu.qspider.quiz_studentms.exception.StudentException;

public interface StudentRepo extends CrudRepository<Student,Long> {
     Boolean existsByEmail(String email) throws StudentException;	
}
