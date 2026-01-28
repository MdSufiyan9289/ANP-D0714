package edu.qspider.quiz_userms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.qspider.quiz_userms.dto.LoginDto;
import edu.qspider.quiz_userms.dto.UserDto;
import edu.qspider.quiz_userms.exception.MyException;
import edu.qspider.quiz_userms.jwt.JwtUtil;
import edu.qspider.quiz_userms.service.UserService;
import lombok.RequiredArgsConstructor;

@RestController
@Validated
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {
	@Autowired
	private final UserService service;
	@Autowired
	private final AuthenticationManager auth;
	@Autowired
	private final UserDetailsService detailsService;
	@Autowired
	private final JwtUtil jwtUtil;
	@PostMapping("/register")
	public ResponseEntity<Void> register(@RequestBody UserDto dto) throws MyException{
		service.register(dto);
		return new ResponseEntity<Void>(HttpStatus.CREATED);
	}
	@PostMapping("/login")
	public ResponseEntity<String> register(@RequestBody LoginDto dto) throws MyException{
		try {
			 auth.authenticate(new UsernamePasswordAuthenticationToken(dto.getEmail(), dto.getPassword()));
		}
		catch(AuthenticationException e) {
			throw new MyException("INVALID_CREDENTIALS");
		}
		catch(Exception e) {
			throw new MyException("INVALID_CREDENTIALS");
		}
		 UserDetails userDetails=detailsService.loadUserByUsername(dto.getEmail());
		 String jwt=jwtUtil.getToken(userDetails);
		return ResponseEntity.ok(jwt);
	}
	@GetMapping("/get/{id}")
	public ResponseEntity<UserDto> getUserById(@PathVariable Long id)throws MyException{
		return ResponseEntity.ok(service.getUserById(id));
	}
	@GetMapping("/get")
	public ResponseEntity<List<UserDto>> getAlStudents(){
		return ResponseEntity.ok(service.getAllUsers());
	}
	
	@PatchMapping("/update-image")
	public ResponseEntity<UserDto> uploadImage(@RequestBody UserDto user) throws MyException{
		UserDto dto=service.updateUser(user);
		return ResponseEntity.ok(dto);
	}
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteUser(@PathVariable Long id) throws MyException{
		service.deleteUser(id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
}
