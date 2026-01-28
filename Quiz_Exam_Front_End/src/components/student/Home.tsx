import { useContext, useEffect, useState } from "react";
import { DataContext } from "../../context/AppContext";
import ExamCard from "./ExamCard";
import formatDate from "../../utility/DateUtility";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { getAllStudentResults } from "../../service/ResultService";
import { Link } from "react-router-dom";

const Home = () => {
   const user = useSelector((state: any) => state.user);
  const {allExams}=useContext(DataContext);
  const [studentExam,setExams]=useState<any>([])
  const getExamTitle=(id:any)=>{
    return allExams.find((e:any)=>{
      return e.id===id
    })?.title
  }
  const [studentResults,setStudentResults]=useState<any>([]);
  
  useEffect(() => {
    getAllStudentResults(user?.profileId)
    .then(res=>setStudentResults(res.sort((a:any,b:any)=>{ return (new Date(b.date).getTime() - new Date(a.date).getTime())})
)).catch((error) => toast.error(error?.response?.data?.errorMsg));
   setExams(allExams?.sort((a:any,b:any)=>{return b?.id-a?.id}).slice(0,5))
  }, [allExams]);
  return (
    <div className="w-full">
      <div className="h-110 px-12 py-7 w-full flex  justify-between bg-white items-center">
        <div className="*:mt-6 self-center w-100 relative">
          <h1 className="text-4xl text-primary-950 font-semibold">
            Welcome to the Online Exam Portal
          </h1>
          <h4>
            Test your knowledge with our online exams for python,Java, and more
            subjects!
          </h4>
          <a href="#exams" className="bg-pinegreen-800  absolute  rounded-lg text-white px-8 text-center py-3 hover:bg-pinegreen-900">
            Get Started
          </a>
        </div>
        <div className="w-160">
          <img src="/exam5.jpg" alt="exam" className="w-full h-full" />
        </div>
      </div>
      <div className="p-5 bg-gray-200">
        <h2 className="text-3xl font-semibold">Rencent Exams</h2>
        <div id="exams" className="py-5 flex gap-8 justify-center">
          {studentExam.map((exam: any) => {
            return <ExamCard exam={exam} />;
          })}
        </div>
         <div className="flex py-3 justify-center">
              <Link
                to="/student/exams"
                className="py-3 px-8 bg-primary-600 hover:bg-white hover:text-primary-600 cursor-pointer rounded-lg text-white "
              >
                Show All
              </Link>
            </div>
      </div>

      <hr />

      <div className="w-full bg-gray-200 p-5">
        <h2 className="text-3xl font-semibold">Recent Results</h2>
        {studentResults.length !== 0 ? (
          <main>
            <table className="w-full  mt-6 [&_th]:py-2 ">
              <thead className="bg-black text-white [&_th]:py-3">
                <tr>
                  <th>S.no</th>
                  <th>Exam</th>
                  <th>Quest Attempted</th>
                  <th>Score</th>
                  <th>Status</th>
                  <th>Date</th>
                  
                </tr>
              </thead>
              <tbody className="bg-white  [&_td]:py-3 [&_td]:min-w-12  text-center  text-black  ">
                {studentResults.slice(0,5).map((result: any, ind: any) => {
                  return (
                    <tr key={result?.id}>
                      <td>{ind + 1}</td>
                      <td>{getExamTitle(result?.examId)}</td>
                      <td>{result?.attemptedQues}</td>
                      <td>{result?.score}</td>
                      <td className="flex justify-center items-center">
                        <div
                          className={`text-white py-1 px-5 ${result?.result==="Pass"?"bg-green-400":"bg-red-400"} rounded-lg w-1/2`}
                        >
                          {result?.result}
                        </div>{" "}
                      </td>
                      <td>{formatDate(result?.date)} </td>
                      
                    </tr>
                  );
                })}
              </tbody>
            </table>
             <div className="flex py-3 justify-center">
              <Link
                to="/student/results"
                className="py-3 px-8 bg-primary-600 hover:bg-white hover:text-primary-600 cursor-pointer rounded-lg text-white "
              >
                Show All
              </Link>
            </div>
          </main>
        ) : (
          <div>
            <h3 className="text-center font-semibold text-black/25 italic text-2xl">
              No Results Present
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
