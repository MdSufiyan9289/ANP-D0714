import { type JSX } from "react";
import { useSelector } from "react-redux";
import {jwtDecode} from "jwt-decode";
import { Navigate } from "react-router-dom";

interface PublicRouteInterface{
    children:JSX.Element
}
const PublicRoute:React.FC<PublicRouteInterface>=({children})=>{
    const token=useSelector((state:any)=>state.jwt);
    if(token){
        const user:any=jwtDecode(token);
       return <Navigate to={`/${user.role.toLowerCase()}/home`}/>
    }
    return children;
}
export default PublicRoute