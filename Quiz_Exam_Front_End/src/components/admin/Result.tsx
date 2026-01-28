import{ useContext } from "react";
import SearchBar from "../SearchBar";
import { DataContext } from "../../context/AppContext";
import formatDate from "../../utility/DateUtility";

const Result = () => {
  const { allResults,allExams,allStudents } = useContext(DataContext);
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
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">All result</h4>
            <SearchBar title={"result"} />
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
                  {allResults.map((result: any, ind: any) => {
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

export default Result;
