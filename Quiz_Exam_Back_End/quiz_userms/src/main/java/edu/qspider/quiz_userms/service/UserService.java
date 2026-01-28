package edu.qspider.quiz_userms.service;

import java.util.List;

import edu.qspider.quiz_userms.dto.LoginDto;
import edu.qspider.quiz_userms.dto.UserDto;
import edu.qspider.quiz_userms.exception.MyException;

public interface UserService {
	
	void register(UserDto dto) throws MyException;
	String login(LoginDto dto) throws MyException;
	UserDto getUserById(Long id) throws MyException;
	void deleteUser(Long id)throws MyException;
	UserDto updateUser(UserDto user)throws MyException;
	List<UserDto> getAllUsers();
}
