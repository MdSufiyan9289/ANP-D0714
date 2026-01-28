import {  useEffect, useState } from "react";
import { ImCross } from "react-icons/im";
import { updateStudentProfile } from "../../service/StudentService";
import toast from "react-hot-toast";

const UpdateProfile = ({ isUpdateModal, setUpdateModal,student,setStudent }: any) => {

  const [updateStudent, setUpdateStudent] = useState<any>({name:"",});
  useEffect(()=>{
    setUpdateStudent({...student,gender:"MALE"});
  },[student])
  const [skills, setSkill] = useState<any>([]);
  const onChange = (e: any) => {
    let name = e.target.name;
    let value = e.target.value;
    setUpdateStudent((prev: any) => {
      return { ...prev, [name]: value };
    });
  };
  const onHandleSubmit = (e: any) => {
    e.preventDefault();
    updateStudentProfile({...updateStudent,skills:skills?.join(',')})
    .then((res:any)=>{
      toast.success("Profile updated successfully")
      setStudent(res)      
    })
    .catch(error=>toast.error(error.response.data.errorMsg))
    setUpdateModal(false);
    setUpdateStudent({});
  };
  return (
    <>
      <form
        onSubmit={onHandleSubmit}
        className={`*:mt-4  flex flex-col gap-2 absolute w-1/3 rounded-xl border-2 p-8 pt-3 bg-white transition-all duration-500 ease-in-out ${
          isUpdateModal ? "top-10" : "-top-250"
        } left-1/3`}
      >
        <div className="flex justify-between items-center">
          <div className="pr-6"></div>
          <h3 className="text-center font-semibold text-2xl ">
            Update Profile
          </h3>
          <ImCross
            size={30}
            className="p-2 hover:bg-primary-100 cursor-pointer"
            onClick={() => setUpdateModal(false)}
          />
        </div>
        <div>
          <label htmlFor="title">Name</label>
          <input
            type="text"
            required
            className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
            placeholder="Name"
            name="name"
            onChange={onChange}
            value={updateStudent?.name}
          />
        </div>
        <div>
          <label htmlFor="hours">Phone</label>
          <input
            type="tel"
            required
            minLength={10}
            className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
            placeholder="Duration in minutes"
            name="phone"
            onChange={onChange}
            value={updateStudent?.phone}
          />
        </div>
        <div>
          <label htmlFor="hours">Date of birth</label>
          <input
            type="date"
            required
            className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
            placeholder="Date of birth"
            name="dob"
            onChange={onChange}
            value={updateStudent?.dob}
          />
        </div>
        <div>
          <label htmlFor="hours">Gender</label>
          <select className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600" name="gender" onChange={onChange}>
            <option value="MALE" >Male</option>
            <option  value="FEMALE" >Female</option>
            <option  value="OTHER" >Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="hours">Address</label>
          <input
            type="text"
            required
            className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
            placeholder="Address"
            name="address"
            onChange={onChange}
            value={updateStudent?.address}
          />
        </div>
        <div>
          <label htmlFor="hours">Highest Qualification</label>
          <input
            type="text"
            required
            className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
            placeholder="Highest Qualification"
            name="highestQualification"
            onChange={onChange}
            value={updateStudent?.highestQualification}
          />
        </div>
        <div>
          <label htmlFor="status">Skills</label>
          <br />

          <div
            className="flex gap-2 flex-wrap content-between h-15 px-2"
            onChange={(e: any) => {
              let value = e.target.value;
              if (e.target.checked) {
                setSkill((prev: any) => {
                  return [...prev, value];
                });
              } else {
                setSkill((prev: any) => {
                  return prev.filter((skill: any) => {
                    return skill !== value;
                  });
                });
              }
            }}
          >
            <input type="checkbox"  name="skills" value="java" />
            Java
            <input type="checkbox"  name="skills" value="python" />
            Python
            <input type="checkbox" name="skills"  value="kotlin" />
            Kotlin
            <input type="checkbox" name="skills" value="javascript" />
            Javascript
            <input type="checkbox" name="skill" value="c" />
            C
            <input type="checkbox" name="skills" value="c++" />
            C++
            <input type="checkbox" name="skills"  value="html" />
            Html
            <input type="checkbox" name="skills" value="css" />
            Css
          </div>
        </div>
        <div>
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 mt-2 py-3 rounded-lg text-white font-medium"
          >
            Update
          </button>
        </div>
      </form>
    </>
  );
};

export default UpdateProfile;
