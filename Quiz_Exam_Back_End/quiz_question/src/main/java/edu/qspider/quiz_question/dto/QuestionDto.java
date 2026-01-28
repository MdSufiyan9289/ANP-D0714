package edu.qspider.quiz_question.dto;

import edu.qspider.quiz_question.entity.Question;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class QuestionDto {
	private Long id;
	private String question;
	private Difficulty difficulty;
	private String optionA;
	private String optionB;
	private String optionC;
	private String optionD;
	private Answer answer;
	private Long examId;
}
