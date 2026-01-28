package edu.qspider.quiz_examms.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class ExamDto {
	private Long id;
	private String title;
	private LocalDate dateOfInactive;
	private Integer duration;
	private Status status;
	private String thumbnail;
}
