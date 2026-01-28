import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { getExamQuestions } from "../../service/QuestionService";
import toast from "react-hot-toast";
import { getResult } from "../../service/ResultService";

const ResultScreen = () => {
  const [result,setResult]=useState<any>({});
  const { resultId } = useParams();
  const [allExamQues, setAllQUes] = useState<any>([]);
  const userAns:any=JSON.parse(sessionStorage.getItem("user_answer")||'');
  useEffect(() => {
    getResult(resultId)
    .then(res=>{
      setResult(res)
      getExamQuestions(res?.examId)
     .then(res=>setAllQUes(res))
     .catch((error) => toast.error(error?.response?.data?.errorMsg));
    })
    .catch((error) => toast.error(error?.response?.data?.errorMsg));
  }, []);
  return (
    <>
      <div className="flex flex-col items-center py-4 pointer-events-none">
        <h3>Total Question : {allExamQues?.length}</h3>
        <h3>Question Attempted : {result?.attemptedQues}</h3>
        <h3>Score : {result?.score}</h3>
      </div>
      <div>
        {allExamQues.map((quest: any, ind: any) => {
          return (
            <div key={ind} className="p-2">
              <label htmlFor="">
                Q.{ind + 1}.{quest?.question} | {quest?.difficulty}
              </label>{" "}
              <br />
              <div className="flex gap-4 items-center">
                <div className="flex">
                  <input
                    checked={userAns[quest?.id] === "OPTION_A"}
                    disabled
                    type="radio"
                    value="OPTION_A"
                    name={quest?.id}
                  />
                  <h4>{quest?.optionA}</h4>
                </div>
                {quest?.answer === "OPTION_A" && (
                  <FaCheck color="green" size={20} />
                )}
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex">
                  <input
                    checked={userAns[quest?.id] === "OPTION_B"}
                    disabled
                    type="radio"
                    value="OPTION_B"
                    name={quest?.id}
                  />
                  <h4>{quest?.optionB}</h4>
                </div>
                {quest?.answer === "OPTION_B" && (
                  <FaCheck color="green" size={20} />
                )}
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex">
                  <input
                    checked={userAns[quest?.id] === "OPTION_C"}
                    disabled
                    type="radio"
                    value="OPTION_C"
                    name={quest?.id}
                  />
                  <h4>{quest?.optionC}</h4>
                </div>
                {quest?.answer === "OPTION_C" && (
                  <FaCheck color="green" size={20} />
                )}
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex">
                  <input
                    checked={userAns[quest?.id] === "OPTION_D"}
                    disabled
                    type="radio"
                    value="OPTION_D"
                    name={quest?.id}
                  />
                  <h4>{quest?.optionD}</h4>
                </div>
                {quest?.answer === "OPTION_D" && (
                  <FaCheck color="green" size={20} />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center items-center">
        <Link to="/student/home" className="bg-primary-900 text-white px-8 py-2.5 rounded-lg hover:bg-primary-500">Go to home</Link>
      </div>
    </>
  );
};

export default ResultScreen;
