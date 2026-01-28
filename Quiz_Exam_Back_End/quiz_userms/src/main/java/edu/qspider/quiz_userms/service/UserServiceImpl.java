package edu.qspider.quiz_userms.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_userms.dto.LoginDto;
import edu.qspider.quiz_userms.dto.Role;
import edu.qspider.quiz_userms.dto.UserDto;
import edu.qspider.quiz_userms.entity.User;
import edu.qspider.quiz_userms.exception.MyException;
import edu.qspider.quiz_userms.external.dto.StudentDto;
import edu.qspider.quiz_userms.external.service.StudentService;
import edu.qspider.quiz_userms.repository.UserRepo;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
	
	private final UserRepo repo;
	
	private final ModelMapper mapper;
	
	private final PasswordEncoder passwordEncoder;
	
	private final StudentService studentService;
	

	@Override
	public void register(UserDto dto) throws MyException {
		if(repo.existsByEmail(dto.getEmail()))
			throw new MyException("USER_ALREADY_EXIST");
		User user=mapper.map(dto,User.class);
		StudentDto student=mapper.map(dto,StudentDto.class);
		user.setRole(Role.STUDENT);
		user.setPassword(passwordEncoder.encode(dto.getPassword()));
		Long profileId=studentService.createStudentProfile(student);
		user.setProfileId(profileId);
		repo.save(user);
	}
	@Override
	public String login(LoginDto dto) throws MyException {
		User user=repo.findByEmail(dto.getEmail()).orElseThrow(()->new MyException("USER_NOT_FOUND"));
		if(!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
			throw new MyException("INVALID_CREDENTIALS");
		}
		return "Logged in successfully";
	}
	@Override
	public UserDto getUserById(Long id) throws MyException {
		User user=repo.findById(id).orElseThrow(()->new MyException("USER_NOT_FOUND"));
		return mapper.map(user,UserDto.class);
	}
	@Override
	public UserDto updateUser(UserDto user) throws MyException {
		User u=repo.findById(user.getId()).orElseThrow(()->new MyException("USER_NOT_FOUND"));
		User u2=mapper.map(user,User.class);
		u2.setPassword(u.getPassword());
		u2.setRole(u.getRole());
		User newUser=repo.save(u2);
		mapper.map(newUser,user);
		user.setPassword(null);
		return user;
	}
	@Override
	public void deleteUser(Long id) throws MyException {
		// TODO Auto-generated method stub
		User u=repo.findById(id).orElseThrow(()->new MyException("USER_NOT_FOUND"));
		repo.delete(u);
	}
	@Override
	public List<UserDto> getAllUsers() {
		List<User> users=(List<User>)repo.findAll();
		return users.stream().map(u->{
			UserDto dto=mapper.map(u,UserDto.class);
			dto.setPassword(null);			
			return dto;
		}).toList();
	}
	
}
