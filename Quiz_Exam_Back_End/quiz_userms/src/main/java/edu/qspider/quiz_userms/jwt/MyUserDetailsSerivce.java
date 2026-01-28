package edu.qspider.quiz_userms.jwt;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_userms.entity.User;
import edu.qspider.quiz_userms.repository.UserRepo;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MyUserDetailsSerivce implements UserDetailsService {
	
	@Autowired
	private final UserRepo repo;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		User user=repo.findByEmail(username).orElseThrow(()->new UsernameNotFoundException("USER_NOT_FOUND"));
		return new CustomeUserDetails(user.getId(),user.getPassword(),user.getEmail(),user.getRole(),user.getProfileId(),user.getName(),user.getImage());	
	}

}
