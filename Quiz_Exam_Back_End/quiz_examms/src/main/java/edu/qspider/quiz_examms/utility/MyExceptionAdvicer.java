package edu.qspider.quiz_examms.utility;

import java.time.LocalDateTime;

import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import edu.qspider.quiz_examms.exception.ExamException;
import lombok.RequiredArgsConstructor;

@RestControllerAdvice
@RequiredArgsConstructor
public class MyExceptionAdvicer {
	private final Environment environment;
	
	@ExceptionHandler(exception = Exception.class)
	public ResponseEntity<ErrorInfo> handleGlobalError(Exception e){
		ErrorInfo info=new ErrorInfo(HttpStatus.INTERNAL_SERVER_ERROR.value(),"Some error occured",LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(info,HttpStatus.INTERNAL_SERVER_ERROR);
	}
	@ExceptionHandler(ExamException.class)
	public ResponseEntity<ErrorInfo> handleMyException(ExamException e){
		ErrorInfo info=new ErrorInfo(HttpStatus.INTERNAL_SERVER_ERROR.value(),environment.getProperty(e.getMessage()),LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(info,HttpStatus.INTERNAL_SERVER_ERROR);
	}
}
