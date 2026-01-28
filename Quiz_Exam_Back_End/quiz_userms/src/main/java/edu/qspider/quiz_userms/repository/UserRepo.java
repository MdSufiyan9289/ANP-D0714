package edu.qspider.quiz_userms.repository;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

import edu.qspider.quiz_userms.entity.User;

public interface UserRepo extends CrudRepository<User, Long>{
	
	Boolean existsByEmail(String email);
	Optional<User> findByEmail(String email);

}
