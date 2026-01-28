import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getExam } from "../../service/ExamService";
import toast from "react-hot-toast";
import { getExamQuestions } from "../../service/QuestionService";
import { addResult } from "../../service/ResultService";

const ExamScreen = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  const { examId } = useParams();
  const [userAns, setUserAns] = useState<any>({});
  const [allExamQues, setAllQUes] = useState<any>([]);
  const [exam, setExam] = useState<any>({});
  const [timer, setTimer] = useState(10);
  const [resultId,setResultId]=useState<any>(null);

  useEffect(() => {
    getExam(examId)
      .then((res) => {
        setExam(res)
        setTimer(res.duration*60)
      })
      .catch((error) => toast.error(error?.response?.data?.errorMsg));

    getExamQuestions(examId)
      .then((res) => {
        setAllQUes(res);
      })
      .catch((error) => toast.error(error?.response?.data?.errorMsg));
  }, []);

  const onChange = (id: any, userAnswer: any) => {
    setUserAns((prev: any) => {
      return { ...prev, [id]: userAnswer };
    });
  };
  let interval: any = null;
  useEffect(() => {
    interval = setInterval(() => {
      setTimer((prev: any) => {
        return prev - 1;
      });
      if (timer < 1) {
        clearInterval(interval);
        setTimer(0);
        automaticSubmit();
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [timer]);
   const getResult=(total:any,score:any)=>{
    let perc=(score/total)*100;
    if(perc<40)
      return "Fail"
    return "Pass"
  }
  const calculateResult=()=>{
clearInterval(interval);
    sessionStorage.setItem("user_answer", JSON.stringify(userAns));
    let score=0;
    let unAttemptedQues=0;
    allExamQues?.forEach((q:any) => {
       if(!userAns[q?.id])
        unAttemptedQues++;
       else if(userAns[q?.id]===q?.answer){
         score++

       }
    });
    let result=getResult(allExamQues?.length,score);
    let r:any={
      studentId:user?.profileId,
      examId:examId,
      score:score+"/"+allExamQues.length,
      attemptedQues:allExamQues.length-unAttemptedQues,
      result:result
    }
    return r;
  }
  const automaticSubmit=()=>{
    const r=calculateResult();
    addResult(r)
    .then(res=>setResultId(res?.id))
    .catch((error) => toast.error(error?.response?.data?.errorMsg));
  }
  const onHandleSumbit = () => {
    const con = confirm("Are you sure you want to submit?");
    if (!con) return;
    const r=calculateResult();
    addResult(r)
    .then(res=>{
    navigate("/exam/result/"+res?.id);
    })
    .catch((error) => toast.error(error?.response?.data?.errorMsg));
  };
  return (
    <>
      <div
        aria-disabled
        className={`bg-gray-200 ${
          timer < 1 && "pointer-events-none opacity-50"
        }`}
      >
        {" "}
        <div
          className={`text-xl fixed top-24 px-5 py-2 bg-gray-300 ${
            timer > 10 ? "text-black" : "text-red-600"
          } shadow-2xl rounded-2xl right-10 font-semibold`}
        >
          Timer:{timer}
        </div>
        <header>
          <h2 className="text-center text-3xl font-semibold pt-4">{exam?.title} Quiz</h2>
        </header>
        <form onSubmit={(e:any)=>{
          e.preventDefault();
          onHandleSumbit()
        }} className="*:mt-8 w-full h-full  px-6 py-2">
          {allExamQues.map((quest: any, ind: any) => {
            return (
              <div
                className="p-2"
                onChange={(e: any) => onChange(quest?.id, e.target.value)}
              >
                <label htmlFor="">
                  Q{ind + 1}.{quest?.question} | <b> {quest.difficulty}</b>
                </label>{" "}
                <br />
                <input type="radio" value="OPTION_A" name={quest?.id} />{" "}
                {quest?.optionA} <br />
                <input type="radio" value="OPTION_B" name={quest?.id} />{" "}
                {quest?.optionB}
                <br />
                <input type="radio" value="OPTION_C" name={quest?.id} />{" "}
                {quest?.optionC} <br />
                <input type="radio" value="OPTION_D" name={quest?.id} />{" "}
                {quest?.optionD} <br />
              </div>
            );
          })}

          <div className="flex justify-center">
            <button
              type="submit"
              className="text-white bg-primary-900 py-2 px-10 hover:bg-primary-950  text-lg rounded-lg"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      <div
        className={`fixed  flex justify-center items-center flex-col rounded-md px-10 py-5 z-20 bg-gray-400 shadow-2xl text-red-600 gap-3 left-135 transition-all duration-500 ease-in-out ${
          timer < 1 ? "top-1/2" : "-top-40"
        }`}
      >
        <h1 className=" text-4xl font-body font-bold">Times Up</h1>
        <button
          className=" py-1.5 px-5 hover:bg-primary-600 text-white bg-primary-500 rounded-md"
          onClick={() => {
            sessionStorage.setItem("user_answer", JSON.stringify(userAns));
            navigate(`/exam/result/${resultId}`);
          }}
        >
          View Result
        </button>
      </div>
    </>
  );
};

export default ExamScreen;
