package edu.qspider.quiz_resultms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import edu.qspider.quiz_resultms.dto.AttemptDto;
import edu.qspider.quiz_resultms.entity.Result;
import edu.qspider.quiz_resultms.exception.ResultException;

public interface ResultRepo extends JpaRepository<Result,Long> {
	List<Result> findByStudentId(Long id)throws ResultException;
	List<Result> findByExamId(Long id)throws ResultException;
	List<Result> findByStudentIdAndExamId(Long studentId,Long examId);
	@Query("select count(*) as count, r.studentId as student, r.examId as exam from Result r group by r.studentId,r.examId having r.studentId=:studentId and r.examId=:examId")
	Optional<AttemptDto> getNoOfAttempts(@Param("studentId")Long studentId, @Param("examId") Long examId) throws ResultException;
}
