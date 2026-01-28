import { createContext, useEffect, useState } from "react";
import { getAllExams } from "../service/ExamService";
import { getAllResults } from "../service/ResultService";
import { getAllQuestions } from "../service/QuestionService";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { getAllStduents } from "../service/StudentService";
import { getAllUsers, getUserById } from "../service/UserService";
import { jwtDecode } from "jwt-decode";

export const DataContext = createContext<any>({});
const AppContext = ({ children }: any) => {
  const [allExams, setAllExams] = useState<any>([]);
  const [allQuestions, setAllQuestions] = useState<any>([]);
  const [allResults, setAllResults] = useState<any>([]);
  const [allStudents, setAllStudents] = useState<any>([]);
  const [allUsers,setAllUsers]=useState<any>([])
  const[userImage,setUserImage]=useState<any>(null);
  let jwt=useSelector((state:any)=>state.jwt)
  useEffect(() => {
    if (jwt) {
      let data:any=jwtDecode(jwt);
      getAllExams()
        .then((res) => setAllExams(res))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));

      getAllResults()
        .then((res) => setAllResults(res))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));

      getAllQuestions()
        .then((res) => setAllQuestions(res))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));

      getAllStduents()
      .then((res) => setAllStudents(res))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));
      getAllUsers()
      .then((res) => setAllUsers(res))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));
        getUserById(data?.id)
        .then(res=>setUserImage(res?.image))
        .catch((error) => toast.error(error?.response?.data?.errorMsg));
    }
  }, [jwt]);

  let value = {
    allExams,
    setAllExams,
    allQuestions,
    setAllQuestions,
    allStudents,
    setAllStudents,
    allResults,
    setAllResults,
    allUsers,
    setAllUsers,
    userImage,
    setUserImage
  };
  return (
    <div>
      <DataContext.Provider value={value}>{children}</DataContext.Provider>
    </div>
  );
};

export default AppContext;
