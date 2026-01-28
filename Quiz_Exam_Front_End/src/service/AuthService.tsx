import axiosInstance from "../interceptor/AxiosInterceptor"

const LoginService=async(user:any)=>{
    return axiosInstance.post("/user/login",user)
    .then((res)=>res.data)
    .catch(error=>{throw error})
}
const RegisterService=async(user:any)=>{
    return axiosInstance.post("/user/register",user)
    .catch(error=>{throw error})
}
export {LoginService,RegisterService}