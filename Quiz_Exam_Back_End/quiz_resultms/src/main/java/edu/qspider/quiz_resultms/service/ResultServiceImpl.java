package edu.qspider.quiz_resultms.service;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_resultms.dto.AttemptDto;
import edu.qspider.quiz_resultms.dto.ResultDto;
import edu.qspider.quiz_resultms.entity.Result;
import edu.qspider.quiz_resultms.exception.ResultException;
import edu.qspider.quiz_resultms.repository.ResultRepo;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ResultServiceImpl implements ResultService{
	
	private final ResultRepo repo;
	private final ModelMapper mapper;
	@Override
	public List<ResultDto> getResultsByExamId(Long examId) throws ResultException {
		List<Result> rs=repo.findByExamId(examId);
		return rs.stream().map(r->mapper.map(r,ResultDto.class)).toList();
	}
	@Override
	public List<ResultDto> getResultsByStudentId(Long studentId) throws ResultException {
		List<Result> rs=repo.findByStudentId(studentId);
		return rs.stream().map(r->mapper.map(r,ResultDto.class)).toList();
		
	}
	@Override
	public ResultDto addResult(ResultDto result) throws ResultException {
		Optional<AttemptDto> opt=repo.getNoOfAttempts(result.getStudentId(),result.getExamId());
		if(opt.isPresent()&&opt.get().getCount()==3) {
			throw new ResultException("ATTEMPT_LIMIT");
		}
		Result r= mapper.map(result, Result.class);
		mapper.map(repo.save(r), result);
		return result;
	}
//	@Override
//	public ResultDto updateResult(ResultDto result) throws ResultException {
//		Result r=repo.findById(result.getId()).orElseThrow(()->new ResultException(""));
//		mapper.map(result,r);
//		Result r2= repo.save(r);
//		mapper.map(r2,result);
//		return result;
//	}
	@Override
	public List<ResultDto> getAllResults() {
		return repo.findAll().stream().map(r->mapper.map(r,ResultDto.class)).toList();
	}
	@Override
	public ResultDto getById(Long id) throws ResultException {
		Result r=repo.findById(id).orElseThrow(()->new ResultException("RESULT_NOT_FOUND"));
		return mapper.map(r,ResultDto.class);
	}
	@Override
	public Integer getStudentAttempt(Long studentId, Long examId) throws ResultException {
		Optional<AttemptDto> opt=repo.getNoOfAttempts(studentId,examId);
		if(opt.isPresent())
			return opt.get().getCount();
		return 0;
	}
}
