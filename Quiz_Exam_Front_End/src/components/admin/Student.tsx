import { useContext } from "react";
import SearchBar from "../SearchBar";
import { FaTrash, FaUser } from "react-icons/fa";

import { deleteUser } from "../../service/UserService";
import toast from "react-hot-toast";
import { DataContext } from "../../context/AppContext";

const Student = () => {
  const { allStudents,allUsers } = useContext(DataContext);
  const getImageUrl = (id: any) => {
    return allUsers?.find((user:any)=>{
      return user?.profileId===id
    })?.image;
  };
  const onDelete = (id: any) => {
    let cnf = confirm("Are you sure you want to remove this student?");
    if (cnf)
      deleteUser(id).catch((error) => toast.error(error.reponse.data.errorMsg));
  };
  return (
    <>
      <div className="w-full min-h-screen bg-gray-200 p-3 relative">
        <div className="rounded-md p-4 min-h-70 bg-slate-300">
          <header className="w-full flex justify-between items-center">
            <h4 className="text-xl font-semibold">All Students</h4>
            <SearchBar title={"students"} />
          </header>
          {allStudents.length !== 0 ? (
            <main>
              <table className="w-full  mt-6 [&_th]:py-2 ">
                <thead className="bg-black text-white [&_th]:py-3">
                  <tr>
                    <th>S.no</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Address</th>
                    <th>Highest Qualification</th>
                    <th>Skills</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white  [&_td]:py-3 [&_td]:min-w-12  text-center  text-black  ">
                  {allStudents?.map((student: any, ind: any) => {
                    let imageUrl=getImageUrl(student?.id)
                    return (
                      <tr key={student?.id}>
                        <td>{ind + 1}</td>
                        <td>
                          <div className="w-full h-full flex justify-center gap-2 items-center">
                            {imageUrl ? (
                              <img
                                className="w-10 h-10 rounded-full"
                                src={imageUrl}
                                alt="thumbnail"
                              />
                            ) : (
                              <FaUser
                                className="rounded-full bg-black p-1"
                                color="white"
                                size={30}
                              />
                            )}
                            <h4>{student?.name}</h4>
                          </div>
                        </td>
                        <td>{student?.email}</td>
                        <td>{student?.gender}</td>
                        <td>{student?.address}</td>
                        <td>{student?.highestQualification} </td>
                        <td className=" max-w-30 ">{student?.skills} </td>
                        <td className="px-2">
                          <div
                            className="flex gap-1 text-white justify-center items-center rounded-md bg-red-500 py-1.5 cursor-pointer hover:bg-red-600"
                            onClick={() => {
                              onDelete(student?.id);
                            }}
                          >
                            <FaTrash color="white" />
                            <h5>Remove</h5>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </main>
          ) : (
            <div>
              <h3 className="text-center font-semibold text-black/25 italic text-2xl">
                No Students Present
              </h3>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Student;
