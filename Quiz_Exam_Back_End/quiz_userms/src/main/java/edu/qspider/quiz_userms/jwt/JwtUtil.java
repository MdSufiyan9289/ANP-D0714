package edu.qspider.quiz_userms.jwt;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil  {
	private static final Long JWT_TOKEN_VALIDITY = 5 * 6 * 60l;
	private static final String SECRET= "b629f4abc39c8ea92f67bfd91afe6df4211afef83a96ce586615728b95bb6c78e049aac2b50b7075a71130b9e204a9f12cd6f1cb094491f352763d9c0e04a8aa";

	public String getToken(UserDetails uDetails) {
		CustomeUserDetails userDetails=(CustomeUserDetails)uDetails;
		Map<String,Object> claims=new HashMap<String, Object>();
		claims.put("id",userDetails.getId());
		claims.put("email",userDetails.getUsername());
		claims.put("name", userDetails.getName());
		claims.put("role", userDetails.getRole());
		claims.put("profileId", userDetails.getProfileId());
		claims.put("image",userDetails.getImage());
		return doGenerateToken(claims,userDetails.getUsername());
	}
	
	@SuppressWarnings("deprecation")
	private String doGenerateToken(Map<String,Object> claims,String subject) {
    	 return Jwts.builder()
    			 .setClaims(claims)
    			 .setIssuedAt(new Date(System.currentTimeMillis()))
    			 .setSubject(subject).setExpiration(new Date(System.currentTimeMillis()+JWT_TOKEN_VALIDITY*1000))
    			 .signWith(SignatureAlgorithm.HS512,Keys.hmacShaKeyFor(SECRET.getBytes())).compact();
     }

}
