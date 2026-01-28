package edu.qspider.quiz_studentms.service;

import java.util.List;

import edu.qspider.quiz_studentms.dto.StudentDto;
import edu.qspider.quiz_studentms.exception.StudentException;

public interface StudentService {
	void removeStudent(Long id) throws StudentException;
	StudentDto getStudentById(Long id)throws StudentException;
	List<StudentDto> getAllStudents()throws StudentException;
	StudentDto updateStudent(StudentDto dto)throws StudentException;
	Long createStudent(StudentDto studentDto) throws StudentException;
	StudentDto getStudent(Long id) throws StudentException;
}
