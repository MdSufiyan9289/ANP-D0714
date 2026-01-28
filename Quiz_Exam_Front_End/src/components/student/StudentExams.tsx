import { useContext, useEffect } from "react";
import SearchBar from "../SearchBar";
import { DataContext } from "../../context/AppContext";
import { MdMenuBook } from "react-icons/md";
import { Link } from "react-router-dom";
import { getAllExams } from "../../service/ExamService";
import toast from "react-hot-toast";
import { getAllQuestions } from "../../service/QuestionService";

const StudentExam = () => {
  const { allExams, allQuestions, setAllExams, setAllQuestions } =
    useContext(DataContext);

  useEffect(() => {
    getAllExams()
      .then((res) => setAllExams(res))
      .catch((error) => toast.error(error?.response?.data?.errorMsg));
    getAllQuestions()
      .then((res) => setAllQuestions(res))
      .catch((error) => toast.error(error?.response?.data?.errorMsg));
  }, []);
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">All Exams</h4>
            <SearchBar title={"exams"} />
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
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white  [&_td]:py-3  text-center  text-black  ">
                  {allExams.map((exam: any, ind: any) => {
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
                        <td className="w-50 pl-5">
                          <Link
                            to={`/exam/instructions/${exam?.id}`}
                            className="flex gap-1 w-1/2 justify-center items-center rounded-md bg-sky-500 px-4 py-1 text-white hover:bg-sky-600 cursor-pointer"
                            onClick={() => {}}
                          >
                            <MdMenuBook color="white" />
                            <h5>Take</h5>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </main>
          ) : (
            <div>
              <h3 className="text-center font-semibold text-black/25 italic text-2xl">
                No Exams Present
              </h3>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StudentExam;
