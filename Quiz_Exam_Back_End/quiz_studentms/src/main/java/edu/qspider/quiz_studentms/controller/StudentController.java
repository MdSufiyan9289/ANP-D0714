package edu.qspider.quiz_studentms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.qspider.quiz_studentms.dto.StudentDto;
import edu.qspider.quiz_studentms.exception.StudentException;
import edu.qspider.quiz_studentms.service.StudentService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/student")
@RequiredArgsConstructor
public class StudentController {
	
	private final StudentService service;
	@DeleteMapping("/remove/{id}")
	public ResponseEntity<String> removeStudent(@PathVariable Long id) throws StudentException{
		service.removeStudent(id);
		return new ResponseEntity<String>("Student removed successfully",HttpStatus.OK);
	}
	@PostMapping("/create")
	public ResponseEntity<Long> createStudent(@RequestBody StudentDto student) throws StudentException{
		System.err.println(student);
		Long id=service.createStudent(student);
		return ResponseEntity.ok(id);
	}
	@GetMapping("/get")
	public ResponseEntity<List<StudentDto>> getAllStudents() throws StudentException{
		return ResponseEntity.ok(service.getAllStudents());
	}
	@GetMapping("/get/{id}")
	public ResponseEntity<StudentDto> getStudent(@PathVariable Long id) throws StudentException{
		return ResponseEntity.ok(service.getStudent(id));
	}
	@PutMapping("/update")
	public ResponseEntity<StudentDto> updateStudent(@RequestBody StudentDto student)throws StudentException{
		StudentDto dto=service.updateStudent(student);
		return ResponseEntity.ok(dto);
	}
	
}
