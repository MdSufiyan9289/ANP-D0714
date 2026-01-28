package edu.qspider.quiz_question.entity;
import edu.qspider.quiz_question.dto.Answer;
import edu.qspider.quiz_question.dto.Difficulty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Question {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(unique = true)
	private String question;
	private Difficulty difficulty;
	private String optionA;
	private String optionB;
	private String optionC;
	private String optionD;
	private Answer answer;
	private Long examId;
}
