import { useContext, useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import { DataContext } from "../../context/AppContext";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import AddExam from "./AddExam";
import UpdateExam from "./UpdateExam";
import { deleteExam } from "../../service/ExamService";
import toast from "react-hot-toast";
import { deleteAllExamQuestions } from "../../service/QuestionService";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Exam = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "STUDENT")
    navigate(`/${user.role.toLowerCase()}/home`);
  }, []);
  const deletAllExamQuestionsByExamId=(examId:any)=>{
    deleteAllExamQuestions(examId)
    .catch(error=>toast.error(error.response.data.errorMsg))
  }
  let [isAddModal, setAddModal] = useState(false);
  let [isUpdateModal, setUpdateModal] = useState(false);
  let [updatableExam, setUpdatableExam] = useState<any>({});
  const { allExams, allQuestions, setAllExams } = useContext(DataContext);
  const onDelete = (examId: any) => {
    let cnf = confirm("Are you sure you want to delete this Exam?");
    if (cnf) {
      deleteExam(examId)
        .then(() => {
          toast.success("Exam deleted successfully");
          deletAllExamQuestionsByExamId(examId);
          setAllExams(
            allExams.filter((e: any) => {
              return e.id !== examId;
            })
          );
        })
        .catch((error) => toast.error(error?.response?.data?.errorMsg));
    }
  };
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">Manage Exam</h4>
            <SearchBar title={"students"} />
          </header>
          <div
            className="flex justify-center items-center py-3 w-1/8 gap-3 px-5 mt-4 bg-blue-800 hover:bg-blue-900 cursor-pointer rounded-lg text-white"
            onClick={() => setAddModal(true)}
          >
            <FaPlus color="white" size={16} />
            <h4>Add Exam</h4>
          </div>{" "}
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
                        <td>
                          <div className="flex items-center justify-center w-full h-full border text-white gap-2">
                            <div
                              className="flex gap-1 justify-center items-center rounded-md bg-green-900 px-4 py-1 hover:bg-green-950 cursor-pointer"
                              onClick={() => {
                                setUpdateModal(true);
                                setUpdatableExam(exam);
                              }}
                            >
                              <FaEdit color="white" />
                              <h5>Edit</h5>
                            </div>{" "}
                            <div
                              className="flex gap-1 justify-center items-center rounded-md bg-red-500 px-4 py-1 cursor-pointer hover:bg-red-600"
                              onClick={() => {
                                onDelete(exam?.id);
                                

                              }}
                            >
                              <FaTrash color="white" />
                              <h5>Delete</h5>
                            </div>
                          </div>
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
      <AddExam isAddModal={isAddModal} setAddModal={setAddModal} />
      <UpdateExam
        isUpdateModal={isUpdateModal}
        exam={updatableExam}
        setUpdateModal={setUpdateModal}
      />
    </>
  );
};

export default Exam;
