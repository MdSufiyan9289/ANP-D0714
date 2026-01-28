package edu.qspider.quiz_userms.external.dto;


import java.time.LocalDate;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StudentDto {
	private Long id;
	private String name;
	private String email;
	private LocalDate dob;
	private Long phone;
	private String skills;
	private String highestQualification;
	private String address;
	private Gender gender;
	private byte[]image;
}