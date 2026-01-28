package edu.qspider.quiz_question.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import edu.qspider.quiz_question.dto.QuestionDto;
import edu.qspider.quiz_question.entity.Question;
import edu.qspider.quiz_question.exception.QuestionException;
import edu.qspider.quiz_question.repository.QuestionRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class QuestionServiceImpl implements QuestionService{
	
	private final QuestionRepo repo;
	
	private final ModelMapper mapper;

	@Override
	public QuestionDto addQuestion(QuestionDto q) throws QuestionException {
		if(repo.existsByQuestion(q.getQuestion())) {
			throw new QuestionException("");
		}
		Question quest=mapper.map(q,Question.class);
		return mapper.map(repo.save(quest), QuestionDto.class);
	}

	@Override
	public void removeQuestion(Long id) throws QuestionException {
		Question q=repo.findById(id).orElseThrow(()->new QuestionException(""));
		repo.delete(q);
		// TODO Auto-generated method stub
	}

	@Override
	public QuestionDto updateQuestion(QuestionDto q) throws QuestionException {
		// TODO Auto-generated method stub
		Question question=repo.findById(q.getId()).orElseThrow(()->new QuestionException(""));
		mapper.map(q,question);
	   	mapper.map(repo.save(question),q);
		return q;
	}

	@Override
	public List<QuestionDto> getQuestionsByExamId(Long examId) throws QuestionException {
		List<Question> questions=repo.findByExamId(examId);
		return questions.stream().map(q->mapper.map(q,QuestionDto.class)).toList();
	}

	@Override
	public List<QuestionDto> getAllQuestions() {
		List<Question> list=repo.findAll();
		return list.stream().map(q->mapper.map(q,QuestionDto.class)).toList();
	}

	@Override
	public QuestionDto getQuestionById(Long id) throws QuestionException {
		// TODO Auto-generated method stub
		Question question=repo.findById(id).orElseThrow(()->new QuestionException(""));
		return mapper.map(question,QuestionDto.class);
	}
	
   
	@Override
	public void removeAllByExamId(Long examId) throws QuestionException {
		List<Question> questions=repo.findByExamId(examId);
		if(questions==null||questions.size()==0) {
			throw new QuestionException("NO_QUESTIONS_EXIST_FOR_THIS_EXAM");
		}
		repo.deleteByExamId(examId);
	}
	
	

}
