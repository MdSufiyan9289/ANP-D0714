import axiosInstance from "../interceptor/AxiosInterceptor"

const getAllQuestions=async()=>{
     return axiosInstance.get("/question/get")
     .then(res=>res.data)
     .catch(error=>{throw error})
}

const addQuestion=async(quest:any)=>{
     return axiosInstance.post("/question/add",quest)
     .then(res=>res.data)
     .catch(error=>{throw error})
}
const deleteQuestion=async(id:any)=>{
     return axiosInstance.delete("/question/delete/"+id)
     .then()
     .catch(error=>{throw error})
}
const deleteAllExamQuestions=async(examId:any)=>{
     return axiosInstance.delete("/question/delete-all/"+examId)
     .catch(error=>{throw error})
}

const updateQuestion=async(quest:any)=>{
     return axiosInstance.put("/question/update",quest)
     .then(res=>res.data)
     .catch(error=>{throw error})
}
const getExamQuestions=async(examId:any)=>{
     return axiosInstance.get("/question/exam/get/"+examId)
     .then(res=>res.data)
     .catch(error=>{throw error})
}

export {getAllQuestions,addQuestion,deleteQuestion,deleteAllExamQuestions,updateQuestion,getExamQuestions}