import axiosInstance from "../interceptor/AxiosInterceptor";

const getAllResults = async () => {
  return axiosInstance
    .get("/result/get")
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};
const getAllStudentResults = async (id: any) => {
  return axiosInstance
    .get("/result/student/get/" + id)
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};
const getStudentExamAttempt = async (studentId: any, examId: any) => {
  return axiosInstance
    .get(`result/attempt?studentId=${studentId}&examId=${examId}`)
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};
const getStudentResults = async (id: any) => {
  return axiosInstance
    .get("/result/student/get/" + id)
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};

const addResult = async (result: any) => {
  return axiosInstance
    .post("/result/add", result)
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};

const getResult = async (id: any) => {
  return axiosInstance
    .get("/result/get/" + id)
    .then((res) => res.data)
    .catch((error) => {
      throw error;
    });
};
export {
  getAllResults,
  getAllStudentResults,
  getStudentExamAttempt,
  getStudentResults,
  addResult,
  getResult
};
