package edu.qspider.quiz_studentms.service;

import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_studentms.dto.StudentDto;
import edu.qspider.quiz_studentms.entity.Student;
import edu.qspider.quiz_studentms.exception.StudentException;
import edu.qspider.quiz_studentms.repository.StudentRepo;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {
	private final StudentRepo repo;
	
	private final ModelMapper mapper;

	@Override
	public void removeStudent(Long id) throws StudentException {
		Student s=repo.findById(id).orElseThrow(()->new StudentException("STUDENT_NOT_FOUND"));
		repo.delete(s);
	}
	@Override
	public StudentDto getStudentById(Long id) throws StudentException {
		Student s=repo.findById(id).orElseThrow(()->new StudentException("STUDENT_NOT_FOUND"));
		return mapper.map(s,StudentDto.class);
	}
	@Override
	public List<StudentDto> getAllStudents()throws StudentException {
		List <Student> students=(List<Student>) repo.findAll();
		return students.stream().map(s-> mapper.map(s,StudentDto.class))
				.toList();
	}
	@Override
	public StudentDto updateStudent(StudentDto dto)throws StudentException {
		Student s=repo.findById(dto.getId()).orElseThrow(()->new StudentException("STUDENT_NOT_FOUND"));
		mapper.map(dto,s);
		return mapper.map(repo.save(s),StudentDto.class);
	}
	@Override
	public Long createStudent(StudentDto studentDto) throws StudentException {
		if(repo.existsByEmail(studentDto.getEmail())) {
			throw new StudentException("STUDENT_ALREADY_EXIST");
		}
		Student s=mapper.map(studentDto,Student.class);
		return repo.save(s).getId();
	}
	@Override
	public StudentDto getStudent(Long id) throws StudentException {
		Student s=repo.findById(id).orElseThrow(()->new StudentException("STUDENT_NOT_FOUND"));
		// TODO Auto-generated method stub
		return mapper.map(s,StudentDto.class);
	}
}
