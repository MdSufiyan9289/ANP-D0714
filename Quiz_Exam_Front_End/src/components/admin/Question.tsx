import { useContext, useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import { DataContext } from "../../context/AppContext";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import AddQuestion from "./AddQuestion";
import { deleteQuestion } from "../../service/QuestionService";
import toast from "react-hot-toast";
import UpdateQuestion from "./UpdateQuestion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Question = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "STUDENT")
    navigate(`/${user.role.toLowerCase()}/home`);
  }, []);
  let [isAddModal, setAddModal] = useState(false);
  let [isUpdateModal, setUpdateModal] = useState(false);
  let [updatableQues, setUpdatableQues] = useState<any>({});
  const { setAllQuestions, allQuestions, allExams } = useContext(DataContext);
  const getArray = (examId: any) => {
    return allQuestions.filter((q: any) => {
      return q.examId == examId;
    });
  };
  const getAnswer = (correct: any, a: any, b: any, c: any, d: any) => {
    if (correct === "OPTION_A") return a;
    else if (correct === "OPTION_B") return b;
    else if (correct === "OPTION_C") return c;
    else return d;
  };
  const onDelete = (id: any) => {
    let cnf=confirm("Are you sure you want to delete this Exam?")
    if(cnf){
      deleteQuestion(id)
      .then(()=>{
        toast.success("Question deleted successfully")
        setAllQuestions((prev:any)=>{
          return prev.filter((q:any)=>{
            return q.id!=id
          }
        )
        })
      })
      .catch(error=>toast.error(error?.response?.data?.errorMsg))
    }
  };
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">Manage Question</h4>
            <SearchBar title={"quesions"} />
          </header>
          <div
            className="flex justify-center items-center  w-1/7 gap-3 px-4 py-3 mt-4 bg-blue-800 hover:bg-blue-900 cursor-pointer rounded-lg text-white"
            onClick={() => setAddModal(true)}
          >
            <FaPlus color="white" size={16} />
            <h4>Add Question</h4>
          </div>{" "}
          {allQuestions.length !== 0 ? (
            <main className="flex flex-col gap-8 mt-5">
              {allExams.map((e: any) => {
                let filteredList = getArray(e.id);

                return (
                  <>
                    {filteredList.length !== 0 && (
                      <div className="w-full flex flex-col gap-2 ">
                        <div className=" w-fit rounded-l-full rounded-r-full py-2 px-10 text-2xl font-semibold font-serif text-white shadow-xl bg-slate-800">
                          {e.title}
                        </div>

                        <table className="w-full  [&_th]:py-2">
                          <thead className="bg-black text-white [&_th]:py-3">
                            <tr>
                              <th>S.no</th>
                              <th>Question</th>
                              <th>Answer</th>
                              <th>Difficulty</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white  [&_td]:py-3  text-center  text-black">
                            {filteredList.map((q: any, ind: any) => {
                              return (
                                <tr key={ind}>
                                  <td>{ind + 1}</td>
                                  <td>{q?.question}</td>
                                  <td>{getAnswer(q?.answer,q.optionA,q?.optionB,q?.optionC,q?.optionD)}</td>
                                  <td>{q?.difficulty}</td>
                                  <td>
                                    <div className="flex items-center justify-center w-full h-full border text-white gap-2">
                                      <div
                                        className="flex gap-1 justify-center items-center rounded-md bg-green-900 px-4 py-1 hover:bg-green-950 cursor-pointer"
                                        onClick={() => {
                                          setUpdateModal(true);
                                          setUpdatableQues(q);
                                        }}
                                      >
                                        <FaEdit color="white" />
                                        <h5>Edit</h5>
                                      </div>{" "}
                                      <div
                                        className="flex gap-1 justify-center items-center rounded-md bg-red-500 px-4 py-1 cursor-pointer hover:bg-red-600"
                                        onClick={() => {
                                          onDelete(q?.id);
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
                      </div>
                    )}
                  </>
                );
              })}
            </main>
          ) : (
            <div>
              <h3 className="text-center font-semibold text-black/25 italic text-2xl">
                No Question Present
              </h3>
            </div>
          )}
        </div>
      </div>
      <AddQuestion isAddModal={isAddModal} setAddModal={setAddModal} />
      <UpdateQuestion
        isUpdateModal={isUpdateModal}
        question={updatableQues}
        setUpdateModal={setUpdateModal}
      />
    </>
  );
};

export default Question;
