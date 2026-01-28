package edu.qspider.quiz_userms.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginDto {
	@NotBlank(message = "Password is required")
	private String password;
	@NotBlank(message = "Email is required")
	private String email;
	@NotBlank(message = "Role is required")
	private Role role;
}
