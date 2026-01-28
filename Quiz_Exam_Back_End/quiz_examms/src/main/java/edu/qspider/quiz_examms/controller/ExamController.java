package edu.qspider.quiz_examms.controller;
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
import edu.qspider.quiz_examms.dto.ExamDto;
import edu.qspider.quiz_examms.exception.ExamException;
import edu.qspider.quiz_examms.service.ExamService;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/exam")
public class ExamController {
	private final ExamService examService;
	@PostMapping("/add")
	public ResponseEntity<ExamDto> createExam(@RequestBody ExamDto exam)throws ExamException{
		return new ResponseEntity<ExamDto>(examService.addExam(exam),HttpStatus.CREATED);
	}
	@PutMapping("/update")
	public ResponseEntity<ExamDto> updateExam(@RequestBody ExamDto exam)throws ExamException{
		ExamDto e=examService.updateExam(exam);
		return ResponseEntity.ok(e);
	}
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> removeExam(@PathVariable Long id)throws ExamException{
		examService.removeExam(id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
	@GetMapping("/get/{id}")
	public ResponseEntity<ExamDto> getExam(@PathVariable Long id)throws ExamException{
		return ResponseEntity.ok(examService.getExamById(id));
	}
	@GetMapping("/get")
	public ResponseEntity<List<ExamDto>> getExams()throws ExamException{
		return ResponseEntity.ok(examService.getAllExams());
	}
}
