import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaBook } from "react-icons/fa";
import formatDate from "../../utility/DateUtility";
import { useSelector } from "react-redux";
import { getExam } from "../../service/ExamService";
import toast from "react-hot-toast";
import { getStudentExamAttempt } from "../../service/ResultService";
import { getExamQuestions } from "../../service/QuestionService";

const ExamInstruction = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  const [checked,setChecked]=useState(false);
  const [isError,setError]=useState(false);
  const [questions,setQuestions]=useState<any>([]);
    const [exam, setExam] = useState<any>({
  });
  const [attempt,setAttempt]=useState(0);
  const { id } = useParams();
  useEffect(()=>{
     if(!id)
      navigate("/student/home")
     getExam(id)
     .then(res=>setExam(res))
     .catch((error) => toast.error(error?.response?.data?.errorMsg));
     getStudentExamAttempt(user?.id,id)
     .then(res=>{
      setAttempt(res)
     })
     .catch((error) => toast.error(error?.response?.data?.errorMsg));
     getExamQuestions(id)
     .then(res=>setQuestions(res))
     .catch((error) => toast.error(error?.response?.data?.errorMsg));
  },[])

  return (
    <div className="flex justify-between gap-6 [&_a]:hover:underline p-6 bg-gray-200">
      <div className="*:mt-8 [&_h4]:mt-2 max-w-150">
        <div className="flex text-pinegreen-600 text-xl">
          <Link
          to="/student/home">Home</Link> / 
          <Link to={`/student/instructions/${id}`}>Instructions</Link>
        </div>
        <div className="flex gap-3 ">
          <FaBook color="red" size={40} />
          <h2 className="text-4xl font-semibold">Exam Instructions/Rules</h2>
        </div>
        <div>
          <h3 className="text-xl font-semibold">1.Exam Duration</h3>
          <h4>
            {"->"}The total duration of the exam is <strong>{exam?.duration} minutes</strong> .
            The timer will start immediately after the exam begins.
          </h4>
        </div>{" "}
        <div>
          <h3 className="text-xl font-semibold">2.Automatic Submission</h3>
          <h4>
            {"->"}The exam will be automatically submitted when the time
            expires.
          </h4>
        </div>{" "}
        <div>
          <h3 className="text-xl font-semibold">3.Manual Submission</h3>
          <h4>
            {"->"}Students must submit the exam before the time ends. Late
            submissions will not be accepted.
          </h4>
        </div>{" "}
        <div>
          <h3 className="text-xl font-semibold">4.Number of Questions</h3>
          <h4>
            {"->"}The exam consists of a fixed number of multiple-choice
            questions (MCQs).
          </h4>
        </div>{" "}
        <div>
          <h3 className="text-xl font-semibold">5.No Negative Marking</h3>
          <h4>{"->"}There is no negative marking for incorrect answers.</h4>
        </div>{" "}
        <div>
          <h3 className="text-xl font-semibold">6.Three Attempts Only</h3>
          <h4>{"->"}Each student is allowed only three attempts per exam.</h4>
        </div>
        <div>
          <h3 className="text-xl font-semibold">
            7.Do Not Refresh or Close Browser
          </h3>
          <h4>
            {"->"}Refreshing or closing the browser may result in loss of
            progress.
          </h4>
        </div>
        <div>
          <h3 className="text-xl font-semibold">
            8.Stable Internet Connection
          </h3>
          <h4>
            {"->"}Ensure you have a stable internet connection throughout the
            exam.
          </h4>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold">9.Exam Duration</h3>
          <h4>{"->"}Do not try to cheat and perform any suspicious activity</h4>
        </div>
        <div>
          <h3 className="text-xl font-semibold">10.Result Declaration</h3>
          <h4>
            {"->"}Results will be displayed immediately after submission of the
            exam.
          </h4>
        </div>
        <div className="flex gap-1 items-center">
          <input type="checkbox" onChange={(e)=>setChecked(e.target.checked)} />
          <h4 className="mb-2 font-medium">please check the box if you agree with the above terms and conditions</h4>
        </div>
      </div>

      <div className="w-1/3 bg-white shadow-xl h-fit pb-7">
        
          <img
            src={exam?.thumbnail}
            className="w-full h-60 border-b bg-gray-300"
            alt=""
          />
          <div className="*:mt-4 px-5">
          <h4 className="font-semibold text-xl text-center">
            {exam?.title} Exam
          </h4>
          <h4 className="font-medium text-gray-600">No of Questions = {questions?.length}</h4>
          <h4 className="font-medium text-gray-600">Duration of Exam = {exam?.duration} minutes</h4>
          <h4 className="font-medium text-gray-600">Availble till = {formatDate(exam?.dateOfInactive)} </h4>
          {isError&&<h4 className="text-red-600 text-sm text-center">Please tick the check box first to give the exam</h4>}
          <button onClick={()=>{
            if(attempt>=3){
              toast.error("You can take this exam maximum 3 times")
              return
            }
            if(!checked)
              setError(true)
            else{
              setError(false)
              navigate(`/exam/screen/${id}`)
            }
          }} className="w-full hover:bg-pinegreen-900 py-2.5 rounded-lg bg-pinegreen-800 text-white text-lg">Start</button>
          
        </div>
      </div>
    </div>
  );
};


export default ExamInstruction
