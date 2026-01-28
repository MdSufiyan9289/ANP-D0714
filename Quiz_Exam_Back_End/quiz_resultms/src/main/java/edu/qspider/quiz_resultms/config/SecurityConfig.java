package edu.qspider.quiz_resultms.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
	private final static String SECRET_HEADER=
    		"818dc212f1d15a576cb327b2fe6ace8d2618fa35c2eae0902c9d286f2ab21ac7ea0413743ae13cca831d5bcb9a6f8a49915c478e675bd24db05248b665e39ebe";
	   @Bean
	   public SecurityFilterChain getSecurityFilterChain(HttpSecurity security) throws Exception {
//		   security.authorizeHttpRequests(req->req.requestMatchers("/**").permitAll().anyRequest().authenticated());
//		   security.csrf(e->e.disable());
//		   return security.build();
		   security.csrf(e->e.disable())
		   .authorizeHttpRequests(auth->auth.requestMatchers(req->SECRET_HEADER.equals(req.getHeader("X-secret-key")))
				   .permitAll().
				   anyRequest().
				   denyAll());
		   return security.build();
	   }
	   
}