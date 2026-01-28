import{ useContext, useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import { formatDateWithTime } from "../../utility/DateUtility";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getStudentResults } from "../../service/ResultService";
import toast from "react-hot-toast";
import { DataContext } from "../../context/AppContext";

const StudentResults = () => {
  const user = useSelector((state: any) => state.user);

  const[studentResults,setStudentResults]=useState<any>([])
  const{allExams}=useContext(DataContext);
  const getExamTitle=(id:any)=>{
    return allExams.find((e:any)=>{
      return e.id===id
    })?.title
  }
  useEffect(() => {
    getStudentResults(user?.profileId)
    .then(res=>{
      setStudentResults(res)
    })
    .catch(error=>toast.error(error?.response?.data?.errorMsg))
  }, []);
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">All result</h4>
            <SearchBar title={"result"} />
          </header>
          {studentResults.length !== 0 ? (
            <main>
              <table className="w-full  mt-6 [&_th]:py-2 ">
                <thead className="bg-black text-white [&_th]:py-3">
                  <tr>
                    <th>S.no</th>
                    <th>Exam</th>
                    <th>Quest Attempted</th>
                    <th>Score</th>
                    <th>Result</th>
                    <th>Date</th>
                    <th>Action</th>
                    
                  </tr>
                </thead>
                <tbody className="bg-white  [&_td]:py-3 [&_td]:min-w-12  text-center  text-black  ">
                  {studentResults.map((result: any, ind: any) => {
                    return (
                      <tr key={result?.id}>
                        <td>{ind + 1}</td>
                        <td>{getExamTitle(result?.examId)}</td>
                        <td>{result?.attemptedQues}</td>
                        <td>{result?.score}</td>
                        <td>{result?.result} </td>
                        <td>{formatDateWithTime(result?.date)} </td>
                        <td><Link className="underline" to={`/exam/instructions/${result?.examId}`}>Re-Attempt</Link></td>
                        
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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
    </>
  );
};


export default StudentResults
