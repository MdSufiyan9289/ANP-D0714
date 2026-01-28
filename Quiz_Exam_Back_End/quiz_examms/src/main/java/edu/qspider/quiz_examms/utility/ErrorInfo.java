package edu.qspider.quiz_examms.utility;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ErrorInfo {
	private Integer errorCode;
	private String errorMsg;
	private LocalDateTime timestamp;
}
