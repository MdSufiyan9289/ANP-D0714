package edu.qspider.quiz_userms.dto;

import org.hibernate.validator.constraints.Length;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDto {
	private Long id;
	@NotBlank(message = "User Name is required")
	@Length(min = 3,message = "User name length must be greater than 2")
	private String name;
	@NotBlank(message = "Password is required")
	@Length(min = 6,message = "Password length must be greater than 5")
	private String password;
	@NotBlank(message = "Email is required")
	@Email(message = "Invalid email formate")
	private String email;
	private Long profileId;
	private String image;
}
