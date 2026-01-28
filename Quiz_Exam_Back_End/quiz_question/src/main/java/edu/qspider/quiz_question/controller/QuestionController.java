package edu.qspider.quiz_question.controller;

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

import edu.qspider.quiz_question.dto.QuestionDto;
import edu.qspider.quiz_question.exception.QuestionException;
import edu.qspider.quiz_question.service.QuestionService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/question")
public class QuestionController {
	
	private final QuestionService service;
	
	@PostMapping("/add")
	public ResponseEntity<QuestionDto> addQuestion(@RequestBody QuestionDto q)throws QuestionException{
		return new ResponseEntity<QuestionDto>(service.addQuestion(q),HttpStatus.CREATED);
	}
	
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> removeQuestion(@PathVariable Long id)throws QuestionException{
		service.removeQuestion(id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
	@PutMapping("/update")
	public ResponseEntity<QuestionDto> updateQuestion(@RequestBody QuestionDto q)throws QuestionException{
		QuestionDto question=service.updateQuestion(q);
		return ResponseEntity.ok(question);
	}
	
	@GetMapping("/get/{id}")
	public ResponseEntity<QuestionDto> getById(@PathVariable Long id)throws QuestionException{
		return ResponseEntity.ok(service.getQuestionById(id));
	}
	@GetMapping("/get")
	public ResponseEntity<List<QuestionDto>> getAll()throws QuestionException{
		return ResponseEntity.ok(service.getAllQuestions());
	}
	@GetMapping("/exam/get/{examId}")
	public ResponseEntity<List<QuestionDto>> getByExamId(@PathVariable Long examId)throws QuestionException{
		return ResponseEntity.ok(service.getQuestionsByExamId(examId));
	}
	@DeleteMapping("/delete-all/{examId}")
	public ResponseEntity<Void> deleteAllByExamId(@PathVariable Long examId) throws QuestionException{
		service.removeAllByExamId(examId);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
}
