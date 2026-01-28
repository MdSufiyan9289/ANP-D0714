package edu.qspider.quiz_question.utility;

import java.time.LocalDateTime;

import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import edu.qspider.quiz_question.exception.QuestionException;
import lombok.RequiredArgsConstructor;

@RestControllerAdvice
@RequiredArgsConstructor
public class MyExceptionAdviser {
	
	private final Environment environment;
	
	@ExceptionHandler(exception = Exception.class)
	public ResponseEntity<ErrorInfo> handleGlobalException(Exception e){
		ErrorInfo info=new ErrorInfo("Some error occurred",HttpStatus.INTERNAL_SERVER_ERROR.value(),LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(info,HttpStatus.INTERNAL_SERVER_ERROR);
	}
	@ExceptionHandler(QuestionException.class)
	public ResponseEntity<ErrorInfo> handleMyException(QuestionException e){
		ErrorInfo info=new ErrorInfo(environment.getProperty(e.getMessage()),HttpStatus.INTERNAL_SERVER_ERROR.value(),LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(info,HttpStatus.INTERNAL_SERVER_ERROR);
	}
	

}
