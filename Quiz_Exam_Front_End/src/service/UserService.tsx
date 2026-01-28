import axiosInstance from "../interceptor/AxiosInterceptor"

const updateUserProfileImage=async (user:any)=>{
    return axiosInstance.patch("/user/update-image",user)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const getUserById=async(id:any)=>{
    return axiosInstance.get("/user/get/"+id)
    .then(res=>res.data)
    .catch(error=>{throw error})
}
const deleteUser=async(id:any)=>{
    return axiosInstance.delete("/user/delete/"+id)
    .catch(error=>{throw error})
}
const getAllUsers=async()=>{
    return axiosInstance.get("/user/get")
    .then(res=>res.data)
    .catch(error=>{throw error})

}
export {updateUserProfileImage,getUserById,deleteUser,getAllUsers}

