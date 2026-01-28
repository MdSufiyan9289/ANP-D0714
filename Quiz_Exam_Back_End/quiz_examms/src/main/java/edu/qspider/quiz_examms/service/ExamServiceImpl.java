package edu.qspider.quiz_examms.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_examms.dto.ExamDto;
import edu.qspider.quiz_examms.entity.Exam;
import edu.qspider.quiz_examms.exception.ExamException;
import edu.qspider.quiz_examms.repository.ExamRepo;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExamServiceImpl implements ExamService{
	private final ExamRepo repo;
	private final ModelMapper mapper;
	@Override
	public ExamDto addExam(ExamDto exam) throws ExamException {
		if(repo.existsByTitle(exam.getTitle())) {
			throw new ExamException("EXAM_ALREADY_EXIST");
		}
		Exam e=mapper.map(exam,Exam.class);
		return mapper.map(repo.save(e),ExamDto.class);
	}

	@Override
	public void removeExam(Long id) throws ExamException {
		Exam e=repo.findById(id).orElseThrow(()->new ExamException("EXAM_NOT_FOUND"));
		repo.delete(e);
	}

	@Override
	public ExamDto updateExam(ExamDto exam) throws ExamException {
		Exam e=repo.findById(exam.getId()).orElseThrow(()->new ExamException("EXAM_NOT_FOUND"));
		mapper.map(exam,e);
		Exam newExam= repo.save(e);
		mapper.map(newExam,exam);
		// TODO Auto-generated method stub
		return exam;
	}

	@Override
	public ExamDto getExamById(Long id) throws ExamException {
		// TODO Auto-generated method stub
		Exam e=repo.findById(id).orElseThrow(()->new ExamException("EXAM_NOT_FOUND"));
		return mapper.map(e,ExamDto.class);
	}
	@Override
	public List<ExamDto> getAllExams() {
		// TODO Auto-generated method stub
		List<Exam> exams=(List<Exam>)repo.findAll();
		return exams.stream().map(e->mapper.map(e,ExamDto.class)).toList();
	}

}
