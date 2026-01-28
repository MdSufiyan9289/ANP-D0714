package edu.qspider.quiz_userms.external.service;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import edu.qspider.quiz_userms.external.dto.StudentDto;

@Service
@FeignClient(name = "studentms",url = "http://localhost:8081")
public interface StudentService {
	@PostMapping("/student/create")
	public Long createStudentProfile(@RequestBody StudentDto student);
}
