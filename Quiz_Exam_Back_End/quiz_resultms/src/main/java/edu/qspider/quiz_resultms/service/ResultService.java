package edu.qspider.quiz_resultms.service;

import java.util.List;

import edu.qspider.quiz_resultms.dto.ResultDto;
import edu.qspider.quiz_resultms.exception.ResultException;

public interface ResultService {
	
	List<ResultDto> getResultsByExamId(Long examId)throws ResultException;
	List<ResultDto> getResultsByStudentId(Long studentId)throws ResultException;
	ResultDto addResult(ResultDto result) throws ResultException;
//	ResultDto updateResult(ResultDto result) throws ResultException;
	List<ResultDto> getAllResults();
	ResultDto getById(Long id)throws ResultException;
	Integer getStudentAttempt(Long studentId,Long examId) throws ResultException;
}
