import { TfiEmail } from "react-icons/tfi";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaBookReader } from "react-icons/fa";
import { useState } from "react";
import { CiRead } from "react-icons/ci";
import { CiUnread } from "react-icons/ci";
import { LoginService } from "../service/AuthService";
import { useDispatch } from "react-redux";
import { setJwt } from "../store/slices/jwtSlice";
import { setUser } from "../store/slices/userSlice";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
const Login = () => {
  const dispatch=useDispatch();
  const [isHidden, setHidden] = useState(true);
  const [data, setData] = useState<any>({
    email: "",
    password: "",
    role: "ADMIN",
  });
  const onChange = (e: any) => {
    let name = e.target.name;
    let value = e.target.value;
    setData((prev: any) => {
      return { ...prev, [name]: value };
    });
  };
  const handleSubmit=(e:any)=>{
    e.preventDefault();
    LoginService(data)
    .then((res)=>{
      toast.success("Logged in successfully")
      sessionStorage.setItem("token",res);
      dispatch(setJwt(res))
      dispatch(setUser(jwtDecode(res)))
    })
    .catch(error=>toast.error(error?.response?.data?.errorMsg))
  }
  return (
    <div className="w-screen h-screen bg-[url(quiz_bg3.jpg)] bg-cover bg-no-repeat bg-center flex justify-center flex-col gap-2 items-center">
      <div className="flex items-center justify-center gap-2 bg-primary-400 px-7 py-2 rounded-lg ">
        <FaBookReader className="mb-2" size={35} color="white" />

        <h2 className="text-center text-4xl text-white font-bold font-body">
          Examify
        </h2>
      </div>
      <div className=" bg-black/20 w-110 rounded-md items-center gap-4 px-10 py-4">
        <form onSubmit={handleSubmit} className="flex flex-col w-full   bg-transparent gap-4">
          <h3 className="text-center text-3xl underline font-semibold text-white font-body">
            Login
          </h3>
          <div className="flex items-center rounded-lg border border-white p-2 gap-3">
            <TfiEmail color="white" size={25} />
            <input
              type="email"
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Enter the email"
              onChange={onChange}
              required
              name="email"
              value={data?.email}
            />
          </div>{" "}
          <div className="flex items-center rounded-lg border border-white py-1.5 px-3 gap-3">
            <RiLockPasswordLine color="white" size={30} />
            <input
              type={`${isHidden ? "password" : "text"}`}
              className="border-none w-full text-lg outline-none placeholder:text-gray-300 text-white"
              placeholder="Enter the password"
              onChange={onChange}
              name="password"
              value={data?.password}
              required
            />
            {isHidden ? (
              <CiUnread
                onClick={() => setHidden(false)}
                color="white"
                size={27}
                className="cursor-pointer"
              />
            ) : (
              <CiRead
                color="white"
                onClick={() => setHidden(true)}
                size={27}
                className="cursor-pointer"
              />
            )}
          </div>
          <div className="text-center text-xl flex items-center rounded-lg cursor-pointer border text-white border-white p-1 gap-1">
            <div
              onClick={() =>
                setData((prev: any) => {
                  return { ...prev, role: "ADMIN" };
                })
              }
              className={`h-full w-1/2 rounded-lg ${
                data.role === "ADMIN" ? "bg-primary-400" : "bg-transparent"
              } py-1 `}
            >
              Admin
            </div>
            <div
              onClick={() =>
                setData((prev: any) => {
                  return { ...prev, role: "STUDENT" };
                })
              }
              className={`h-full w-1/2 rounded-lg ${
                data.role === "STUDENT" ? "bg-primary-400" : "bg-transparent"
              } py-1 `}
            >
              Student
            </div>
          </div>
          <div>
            <button type="submit" className="w-full py-2 text-white bg-primary-400 rounded-lg mt-1 hover:bg-primary-500 cursor-pointer text-lg">
              Login
            </button>
          </div>
          <div className="text-white text-center">
            If not registered{" "}
            <a className="underline  text-primary-400" href="/register">
              regiter here
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
