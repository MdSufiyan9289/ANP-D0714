import { TfiEmail } from "react-icons/tfi";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaBookReader } from "react-icons/fa";
import { useState } from "react";
import { CiRead } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { CiUnread } from "react-icons/ci";
import { RegisterService } from "../service/AuthService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const navigate=useNavigate();
    const [isPassHidden,setPassHidden]=useState(true);
    const [isCnfHidden,setCnfHidden]=useState(true);
  const [data,setData]=useState<any>({
    name:"",
    email:"",
    password:"",
    cnfPassowrd:""
  })
  const onChange=(e:any)=>{
      let name=e.target.name;
      let value=e.target.value;
      setData((prev:any)=>{
        return {...prev,[name]:value}
      })

  }
   const handleSubmit=(e:any)=>{
    e.preventDefault();
    RegisterService(data)
    .then(()=>{
      toast.success("Registered Sucessfully")
      navigate("/")

    })
    .catch(error=>toast.error(error?.response?.data?.errorMsg))
  }
  return (
    <div className="w-screen h-screen bg-[url(quiz_bg3.jpg)] bg-cover bg-no-repeat bg-center flex justify-center flex-col gap-2 items-center">
      <div className="flex items-center gap-2 justify-center bg-primary-400 rounded-lg px-7 py-2">
        <FaBookReader size={35} className="mb-2" color="white" />

        <h2 className="text-center text-4xl text-white font-bold font-body">
          Examify
        </h2>
      </div>
      <div className=" bg-black/20 w-110 rounded-md items-center gap-4 px-10 py-4">
        <form onSubmit={handleSubmit} className="flex flex-col w-full   bg-transparent gap-4">
          <h3 className="text-center text-3xl underline text-white font-semibold font-body">
            Register
          </h3>
          <div className="flex items-center rounded-lg border border-white p-2 gap-3">
            <FaRegUser color="white" size={25} />
            <input
              type="text"
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Enter the username"
              name="name"
              value={data?.name}
              onChange={onChange}
              required
            />
            
          </div> <div className="flex items-center rounded-lg border border-white p-2 gap-3">
            <TfiEmail color="white" size={25} />
            <input
              type="email"
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Enter the email"
              name="email"
              value={data?.email}
              onChange={onChange}
              required
            />
            
          </div>
          <div className="flex items-center rounded-lg border border-white py-1.5 px-2 gap-3">
            <RiLockPasswordLine color="white" size={30} />
            <input
              type={`${isPassHidden?"password":"text"}`}
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Enter the password"
              name="password"
              onChange={onChange}
              value={data?.password}

              required
            />
           {isPassHidden? <CiUnread onClick={()=>setPassHidden(false)} color="white" size={27} className="cursor-pointer"/>:
            <CiRead color="white" onClick={()=>setPassHidden(true)} size={27} className="cursor-pointer"/>}

          </div>
          <div className="flex items-center rounded-lg border border-white py-1.5 px-2 gap-3">
            <RiLockPasswordLine color="white" size={30} />
            <input
              type={`${isCnfHidden?"password":"text"}`}
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Confirm password"
              name="cnfPassowrd"
              value={data?.cnfPassowrd}
              onChange={onChange}
              required
            />
           {isCnfHidden? <CiUnread onClick={()=>setCnfHidden(false)} color="white" size={27} className="cursor-pointer"/>:
            <CiRead color="white" onClick={()=>setCnfHidden(true)} size={27} className="cursor-pointer"/>}

          </div>
          <div>
            <button type="submit" className="w-full py-2 text-white bg-primary-400 rounded-lg mt-1 hover:bg-primary-500 cursor-pointer text-lg">
              Register
            </button>
          </div>
          <div className="text-white text-center">
            Already registered <a className="underline  text-primary-400" href="/">login here</a>
          </div>
        </form>
      </div>
    </div>
  );
};


export default Register
