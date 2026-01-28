package edu.qspider.quiz_resultms.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.qspider.quiz_resultms.dto.ResultDto;
import edu.qspider.quiz_resultms.exception.ResultException;
import edu.qspider.quiz_resultms.service.ResultService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/result")
public class ResultController {
	
	private final ResultService resultService;
	
	@PostMapping("/add")
	public ResponseEntity<ResultDto> addResult(@RequestBody ResultDto result) throws ResultException{
		System.err.println(result);
		ResultDto r=resultService.addResult(result);
		return new ResponseEntity<ResultDto>(r,HttpStatus.CREATED);
	}
	@GetMapping("/get")
	public ResponseEntity<List<ResultDto>> getAllResults(){
		return ResponseEntity.ok(resultService.getAllResults());	
	}
	@GetMapping("/get/{id}")
	public ResponseEntity<ResultDto> getResultById(@PathVariable Long id) throws ResultException{
		return ResponseEntity.ok(resultService.getById(id));
	}
	@GetMapping("/exam/get/{examId}")
	public ResponseEntity<List<ResultDto>> getAllResultsByExamId(@PathVariable Long examId) throws ResultException{
		return ResponseEntity.ok(resultService.getResultsByExamId(examId));
	}
	@GetMapping("/student/get/{studentId}")
	public ResponseEntity<List<ResultDto>> getAllResultsByStudentId(@PathVariable Long studentId) throws ResultException{
		return ResponseEntity.ok(resultService.getResultsByStudentId(studentId));
	}
	
	@GetMapping("/attempt")
	public ResponseEntity<Integer> getExamAttempts(@RequestParam("studentId") Long studentId,@RequestParam("examId")Long examId)throws ResultException{
		Integer count=resultService.getStudentAttempt(studentId, examId);
		return ResponseEntity.ok(count);
	}

}
