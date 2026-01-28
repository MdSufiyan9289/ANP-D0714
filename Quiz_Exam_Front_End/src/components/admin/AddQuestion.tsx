import { useContext, useState } from "react";
import { DataContext } from "../../context/AppContext";
import { ImCross } from "react-icons/im";
import toast from "react-hot-toast";
import { addQuestion } from "../../service/QuestionService";

const AddQuestion = ({ isAddModal, setAddModal }: any) => {

  const { setAllQuestions, allExams } = useContext(DataContext);
  
    let initial = {
    question: "",
    difficulty: "EASY",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    answer: "OPTION_A",
    examId: allExams[0]?.id,
  };
    const [addQues, setAddQues] = useState<any>(initial);

  const onChange = (e: any) => {
    let name = e.target.name;
    let value = e.target.value;
  
    setAddQues((prev: any) => {
      return { ...prev, [name]: value };
    });
  };

   const optionsList = allExams?.map((e: any) => {
    return {
      examId: e.id,
      examTitle: e.title,
    };
  });
 
  const onHandleSubmit = (e: any) => {
    e.preventDefault();
    addQuestion(addQues)
    .then((res:any)=>{
      toast.success("Question added successfully")
      setAllQuestions((prev:any)=>{
        return [
               ...prev,res
        ]
      })
    })
    .catch((error) => toast.error(error?.response?.data?.errorMsg));
    setAddModal(false);
    setAddQues(initial);
  };
  return (
    <form
      onSubmit={onHandleSubmit}
      className={`*:mt-2  flex flex-col gap-2 absolute w-1/3 rounded-xl border-2 p-8 pt-3 bg-white transition-all duration-500 ease-in-out ${
        isAddModal ? "top-20" : "-top-250"
      } left-1/3`}
    >
      <div className="flex justify-between items-center">
        <div className="pr-6"></div>
        <h3 className="text-center font-semibold text-2xl ">Add Question</h3>
        <ImCross
          size={30}
          className="p-2 hover:bg-primary-100 cursor-pointer"
          onClick={() => setAddModal(false)}
        />
      </div>
      <div>
        <label htmlFor="question">Question</label>
        <input
          type="text"
          required
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter the question"
          name="question"
          onChange={onChange}
          value={addQues?.question}
        />
      </div>
      <div>
        <label htmlFor="optionA">OptionA</label>
        <input
          type="text"
          required
          min={0}
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter OptionA"
          name="optionA"
          onChange={onChange}
          value={addQues?.optionA}
        />
      </div>{" "}
      <div>
        <label htmlFor="optionB">OptionB</label>
        <input
          type="text"
          required
          min={0}
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter OptionB"
          name="optionB"
          onChange={onChange}
          value={addQues?.optionB}
        />
      </div>
      <div>
        <label htmlFor="optionB">OptionC</label>
        <input
          type="text"
          required
          min={0}
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter OptionC"
          name="optionC"
          onChange={onChange}
          value={addQues?.optionC}
        />
      </div>{" "}
      <div>
        <label htmlFor="optionD">OptionD</label>
        <input
          type="text"
          required
          min={0}
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter OptionD"
          name="optionD"
          onChange={onChange}
          value={addQues?.optionD}
        />
      </div>
      <div>
        <label htmlFor="status">Correct option</label>
        <br />
        <select
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          name="answer"
          required
          value={addQues?.answer}
          onChange={onChange}
        >
          <option value="OPTION_A">OptionA</option>
          <option value="OPTION_B">OptionB</option>
          <option value="OPTION_C">OptionC</option>
          <option value="OPTION_D">OptionD</option>
        </select>
      </div>
      <div>
        <label htmlFor="status">Difficulty</label>
        <br />
        <select
          className="w-full p-2 rounded-md border-2 outline-primary-700 border-primary-600"
          name="difficulty"
          required
          value={addQues?.difficulty}
          onChange={onChange}
        >
          <option value="EASY">Easy</option>
          <option value="MEDIUM">Medium</option>
          <option value="HARD">Hard</option>
        </select>
      </div>
      <div>
        <label htmlFor="exam">Exam</label>
        <br />
        <select
          className="w-full p-2 text-black rounded-md border-2 outline-primary-700 border-primary-600"
          name="examId"
          required
          onChange={onChange}
          value={addQues?.examId}
        >
          {optionsList.map((op: any) => {
            return (
              <option className="text-black bg-white" value={op.examId}>
                {op.examTitle}
              </option>
            );
          })}
        </select>
      </div>
      <div>
        <button
          type="submit"
          className="w-full bg-sky-500 hover:bg-sky-600 mt-2 py-2.5 rounded-lg text-white font-medium"
        >
          Add
        </button>
      </div>
    </form>
  );
};
export default AddQuestion;
