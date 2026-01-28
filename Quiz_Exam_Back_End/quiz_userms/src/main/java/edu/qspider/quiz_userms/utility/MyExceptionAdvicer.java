package edu.qspider.quiz_userms.utility;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.ObjectError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;


import edu.qspider.quiz_userms.exception.MyException;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import lombok.RequiredArgsConstructor;

@RestControllerAdvice
@RequiredArgsConstructor
public class MyExceptionAdvicer {
	
	private final Environment environment;
	
	@ExceptionHandler(exception =  Exception.class)
	public ResponseEntity<ErrorInfo> globalExceptionHandler(Exception e) {
		ErrorInfo error = new ErrorInfo("Some Error Occured", HttpStatus.INTERNAL_SERVER_ERROR.value(),
				LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}
	@ExceptionHandler(MyException.class)
	public ResponseEntity<ErrorInfo> myExceptionHandler(MyException e){
		ErrorInfo info=new ErrorInfo(environment.getProperty(e.getMessage()),HttpStatus.INTERNAL_SERVER_ERROR.value(),LocalDateTime.now());
		return new ResponseEntity<ErrorInfo>(info,HttpStatus.INTERNAL_SERVER_ERROR);
	}
	
	@ExceptionHandler({MethodArgumentNotValidException.class,ConstraintViolationException.class})
	public ResponseEntity<ErrorInfo> authExceptionHandler(Exception e){
		String errorMsg;
		if(e instanceof MethodArgumentNotValidException ) {
			errorMsg=((MethodArgumentNotValidException) e)
					.getBindingResult()
					.getAllErrors()
					.stream()
					.map(ObjectError::getDefaultMessage)
					.collect(Collectors.joining(","));
		}
		else {
			errorMsg=((ConstraintViolationException)e)
					.getConstraintViolations()
					.stream()
					.map(ConstraintViolation::getMessage)
					.collect(Collectors.joining(","));
		}
		return new ResponseEntity<ErrorInfo>(new ErrorInfo(errorMsg,HttpStatus.BAD_REQUEST.value(),LocalDateTime.now()),HttpStatus.BAD_REQUEST);
	}

}
