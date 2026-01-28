package edu.qspider.quiz_resultms.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ResultDto {
	private Long id;
	private Long studentId;
	private Long examId;
	private Integer attemptedQues;
	private LocalDateTime date;
	private String score;
	private String result;
}
