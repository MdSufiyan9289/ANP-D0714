import type { JSX } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

interface ProtectedRouteInterface{
    children:JSX.Element;
}
const ProtectedRoute:React.FC<ProtectedRouteInterface>=({children})=>{
    const token=useSelector((state:any)=>state.jwt);
    if(token){
        return children
    }
    return <Navigate to="/"/>
}
export default ProtectedRoute