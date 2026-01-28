package edu.qspider.quiz_userms.config;

import org.springframework.context.annotation.Configuration;

import feign.RequestInterceptor;
import feign.RequestTemplate;

@Configuration
public class FeignClientInterceptor implements RequestInterceptor {
	private final static String SECRET_HEADER=
    		"818dc212f1d15a576cb327b2fe6ace8d2618fa35c2eae0902c9d286f2ab21ac7ea0413743ae13cca831d5bcb9a6f8a49915c478e675bd24db05248b665e39ebe";
	@Override
	public void apply(RequestTemplate template) {
		// TODO Auto-generated method stub
		 template.header("X-secret-key",SECRET_HEADER);
		
	}

}
