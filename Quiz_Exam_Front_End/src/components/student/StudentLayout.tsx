import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const StudentLayout = () => {
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/${user?.role?.toLowerCase()}/home`)
  }, []);
  return (
    <div className="h-screen w-screen">
      <Header />
      <Outlet />
    </div>
  );
};

export default StudentLayout;
