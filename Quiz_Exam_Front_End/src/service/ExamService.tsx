import axiosInstance from "../interceptor/AxiosInterceptor"

const addExamService=async (user:any)=>{
    return axiosInstance.post("/exam/add",user)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const updateExamById=async (user:any)=>{
    return axiosInstance.put("/exam/update",user)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const getExam=async (id:any)=>{
    return axiosInstance.get("/exam/get/"+id)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const getAllExams=async ()=>{
    return axiosInstance.get("/exam/get")
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const deleteExam=async (id:any)=>{
    return axiosInstance.delete('exam/delete/'+id)
    .catch(error=>{throw error})
}
export {addExamService,deleteExam,updateExamById,getExam,getAllExams}
