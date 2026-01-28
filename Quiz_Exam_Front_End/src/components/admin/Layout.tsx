import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const Layout = () => {
  const navigate = useNavigate();
  const user=useSelector(((state:any)=>state.user))
  useEffect(() => {
    navigate(`/${user?.role?.toLowerCase()}/home`);
  }, []);
  return (
    <div className="w-full">
      <Header />
      <Outlet />
    </div>
  );
};

export default Layout;
