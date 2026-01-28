import Card from "./Card";
import { useContext, useEffect, useState } from "react";
import { DataContext } from "../../context/AppContext";

import { Link } from "react-router-dom";
import formatDate from "../../utility/DateUtility";

import { BsQuestionSquareFill } from "react-icons/bs";
import { TfiWrite } from "react-icons/tfi";
import { IoIosPaper } from "react-icons/io";

const Dashbaord = () => {
  const [results,setResults]=useState<any>([]);
  const [exams,setExams]=useState<any>([]);
  
  let {
    allExams,
    allQuestions,
    allResults,
    allStudents
  } = useContext(DataContext);
  useEffect(()=>{
      setResults(allResults.sort((a:any,b:any)=>{return b.id-a.id}).slice(0,5));
      setExams(allExams.sort((a:any,b:any)=>{return b.id-a.id}).slice(0,5));
  },[allExams,allResults])
  const getAllExamsName = () => {
    return allExams
      .map((e: any) => {
        return e.title;
      })
      .join(",");
  };
  const getExamTitle=(id:any)=>{
    return allExams.find((e:any)=>{
      return e.id===id
    })?.title
  }
  const getStudentName=(id:any)=>{
    return allStudents.find((s:any)=>{
      return s.id===id
    })?.name
  }
  const dataList = [
    {
      icon: <TfiWrite size={47} color="blue" />,
      total: allExams.length,
      title: "Exams",
      content: getAllExamsName(),
    },
    {
      icon: <BsQuestionSquareFill size={47} color="darkgreen" />,
      title: "Questions",
      total: allQuestions.length,
      content: "MCQ in " + getAllExamsName(),
    },
    {
      icon: <IoIosPaper size={47} color="darkred" />,
      total: allResults.length,
      title: "Results",
      content: "Completed exams and pending results",
    },
  ];
  return (
    <div className="w-full *:pt-5 pb-5 bg-gray-200 px-8">
      <h3>Admin Dashboard</h3>
      <div className="flex gap-5 items-center justify-center py-3">
        {dataList.map((data: any) => {
          return <Card data={data} />;
        })}
      </div>

      <div className="exam-table min-h-50 flex flex-col shadow-sm p-5 mt-5 bg-slate-300 rounded-lg">
        <header className="my-3">
          <h3 className="font-semibold text-slate-900 text-2xl">My Exams</h3>
        </header>
        {allExams.length !== 0 ? (
          <main>
            <table className="w-full  mt-2 [&_th]:py-2">
              <thead className="bg-black text-white [&_th]:py-3">
                <tr>
                  <th>S.no</th>
                  <th>Title</th>
                  <th>Questions</th>
                  <th>Duration</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="bg-white  [&_td]:py-3  text-center  text-black  ">
                {exams.map((exam: any, ind: any) => {
                  return (
                    <tr key={exam?.id}>
                      <td>{ind + 1}</td>
                      <td>
                        <div className="w-full h-full flex justify-center gap-2 items-center">
                          <img
                            className="w-15 h-10"
                            src={exam?.thumbnail}
                            alt="thumbnail"
                          />
                          <h4>{exam?.title}</h4>
                        </div>
                      </td>
                      <td>
                        {
                          allQuestions?.filter((q: any) => {
                            return q.examId === exam.id;
                          })?.length
                        }{" "}
                        Questions
                      </td>
                      <td>{exam?.duration} minutes</td>
                      <td>{exam?.status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex py-3 justify-center">
              <Link
                to="/admin/exams"
                className="py-3 px-8 bg-primary-600 hover:bg-white hover:text-primary-600 cursor-pointer rounded-lg text-white "
              >
                Show All
              </Link>
            </div>
          </main>
        ) : (
          <div>
            <h3 className="text-center font-semibold text-black/25 italic text-2xl">
              No Exams Present
            </h3>
          </div>
        )}
      </div>
      <div className=" flex flex-col w-full shadow-sm p-5 mt-5 bg-slate-300 rounded-lg">
        <header className="my-3">
          <h3 className="font-semibold text-2xl text-slate-900">
            Recent Results
          </h3>
        </header>
        {allResults.length !== 0 ? (
          <main>
            <table className="w-full  mt-6 [&_th]:py-2 ">
              <thead className="bg-black text-white [&_th]:py-3">
                <tr>
                  <th>S.no</th>
                  <th>Exam</th>
                  <th>Student</th>
                  <th>Quest Attempted</th>
                  <th>Score</th>
                  <th>Result</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody className="bg-white  [&_td]:py-3 [&_td]:min-w-12  text-center  text-black  ">
                {results.map((result: any, ind: any) => {
                  return (
                    <tr key={result?.id}>
                      <td>{ind + 1}</td>
                      <td>{getExamTitle(result?.examId)}</td>
                      <td>{getStudentName(result?.studentId)}</td>
                      <td>{result?.attemptedQues}</td>
                      <td>{result?.score}</td>
                      <td>{result?.result} </td>
                      <td>{formatDate(result?.date)} </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex py-3 justify-center">
              <Link
                to="/admin/results"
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

export default Dashbaord;
