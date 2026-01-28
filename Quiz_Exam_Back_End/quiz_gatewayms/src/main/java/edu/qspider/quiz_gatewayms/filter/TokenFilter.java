package edu.qspider.quiz_gatewayms.filter;

import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import reactor.core.publisher.Mono;

@Component
public class TokenFilter extends AbstractGatewayFilterFactory<TokenFilter.Config> {
	private static final String SECRET_TOKEN = "b629f4abc39c8ea92f67bfd91afe6df4211afef83a96ce586615728b95bb6c78e049aac2b50b7075a71130b9e204a9f12cd6f1cb094491f352763d9c0e04a8aa";
	private final static String SECRET_HEADER = "818dc212f1d15a576cb327b2fe6ace8d2618fa35c2eae0902c9d286f2ab21ac7ea0413743ae13cca831d5bcb9a6f8a49915c478e675bd24db05248b665e39ebe";

	public TokenFilter() {
		super(Config.class);
	}

	public static class Config {}

	@Override
	public GatewayFilter apply(Config config) {

		return (exchange, chain) -> {
			String path = exchange.getRequest().getPath().toString();
			if (path.equals("/user/login") || path.equals("/user/register"))
				return chain
						.filter(exchange.mutate().request(req -> req.header("X-secret-key", SECRET_HEADER)).build());
			HttpHeaders headers=exchange.getRequest().getHeaders();
			if(!headers.containsHeader(HttpHeaders.AUTHORIZATION))
				return unauthorized(exchange, "Auth header is missing");
			String authHeader=headers.getFirst(HttpHeaders.AUTHORIZATION);
			if(authHeader==null||!authHeader.startsWith("Bearer "))
				return unauthorized(exchange, "It must starts with Bearer");
			String token=authHeader.substring(7);
			try {
				Claims claims=Jwts
					     .parser()
					     .setSigningKey(Keys.hmacShaKeyFor(SECRET_TOKEN.getBytes()))
					     .build()
					     .parseClaimsJws(token)
					     .getBody();
			}
			catch(Exception e) {
				return unauthorized(exchange, "Token is missing");
			}
			
			System.err.println(path);
			return chain.filter(exchange.mutate().request(req -> req.header("X-secret-key", SECRET_HEADER)).build());
		};
	}

	private Mono<Void> unauthorized(ServerWebExchange exchange, String msg) {
		System.err.println(msg);
		exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
		return exchange.getResponse().setComplete();
	}

}
