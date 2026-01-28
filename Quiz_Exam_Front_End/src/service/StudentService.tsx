import axiosInstance from "../interceptor/AxiosInterceptor"

const getAllStduents=async ()=>{
    return axiosInstance.get("/student/get")
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const getStudentById=async(id:any)=>{
    return axiosInstance.get("/student/get/"+id)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const updateStudentProfile=async(user:any)=>{
    return axiosInstance.put("/student/update",user)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
export {getAllStduents,getStudentById,updateStudentProfile}