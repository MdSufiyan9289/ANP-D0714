package edu.qspider.quiz_userms.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
	
	private final static String SECRET_HEADER=
    		"818dc212f1d15a576cb327b2fe6ace8d2618fa35c2eae0902c9d286f2ab21ac7ea0413743ae13cca831d5bcb9a6f8a49915c478e675bd24db05248b665e39ebe";
	
	@Bean
	public PasswordEncoder getEncoder() {
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	public SecurityFilterChain getSecurityFilterChain(HttpSecurity security) throws Exception{
		security.csrf(e->e.disable());
		security.authorizeHttpRequests(auth->auth.requestMatchers(req->SECRET_HEADER.equals(req.getHeader("X-secret-key"))).permitAll().anyRequest().denyAll());
		return security.build();
	}
	
	@Bean
	public AuthenticationManager getAuthenticationManager(AuthenticationConfiguration authenticationConfiguration) {
		return authenticationConfiguration.getAuthenticationManager();
	}
}
