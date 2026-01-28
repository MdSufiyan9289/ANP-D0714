import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import UpdateProfile from "./UpdateProfile";
import { getStudentById } from "../../service/StudentService";
import toast from "react-hot-toast";
import { FaEdit, FaUser } from "react-icons/fa";
import formatDate from "../../utility/DateUtility";
import { DataContext } from "../../context/AppContext";

const Profile = () => {
  const [isUpdateModal, setUpdateModal] = useState(false);
  const user = useSelector((state: any) => state.user);
  const {userImage}=useContext(DataContext);
  const [student, setStudent] = useState<any>({  });
               

  useEffect(() => {
    getStudentById(user?.profileId)
      .then((res) => setStudent(res))
      .catch((error) => toast.error(error?.response?.data?.errorMsg));
  }, []);
  return (
    <div className="w-full h-full p-5 relative">
      <div onClick={()=>setUpdateModal(true)} className="bg-primary-900 hover:bg-primary-700 text-white rounded-xl py-3 px-9 cursor-pointer absolute top-47 right-15 font-medium text-xl flex gap-2">
         <FaEdit color="white" size={25}/>
         <h3>Edit</h3>
      </div>
      <div className="flex gap-2 items-center bg-gray-300 p-5">
        <div className="flex flex-col gap-2 items-center">
          {userImage ? (
            <img
              className="w-40 h-40 rounded-full "
              src={userImage}
              alt=""
            />
          ) : (
            <FaUser
              className="rounded-full bg-white p-1 gap-0.5"
              color="black"
              size={170}
            />
          )}
          <h4 className="text-sm">{student?.email}</h4>
        </div>
        <h2 className="font-semibold text-3xl">{student?.name}</h2>
      </div>

      <hr />

      <table className="w-full p-5 border mt-4">
          <tbody className=" [&_td]:w-1/2 [&_td]:pl-20 [&_td]:border [&_td]:py-3 [&>tr>td:last-child]:font-semibold text-lg">
            <tr>
              <td>Date Of Birth</td>
              <td>{formatDate(student?.dob)??"-"}</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>{student?.phone??'-'}</td>
            </tr>
            <tr>
              <td>Gender</td>
              <td>{student?.gender?.toLowerCase()??"-"}</td>
            </tr>
            <tr>
              <td>Address</td>
              <td>{student?.address??'-'}</td>
            </tr>
            <tr>
              <td>Highest Qualification</td>
              <td>{student?.highestQualification??"-"}</td>
            </tr>
            <tr>
              <td>Skills</td>
              <td>{student?.skills??'-'}</td>
            </tr>
          </tbody>
      </table>
      <UpdateProfile
        isUpdateModal={isUpdateModal}
        setUpdateModal={setUpdateModal}
        student={student}
        setStudent={setStudent}
      />
    </div>
  );
};

export default Profile;
