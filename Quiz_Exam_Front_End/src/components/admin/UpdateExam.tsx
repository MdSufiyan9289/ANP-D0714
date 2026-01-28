import { useContext, useEffect, useState } from "react";
import { DataContext } from "../../context/AppContext";
import { ImCross } from "react-icons/im";
import { updateExamById } from "../../service/ExamService";
import toast from "react-hot-toast";
import axios from "axios";

const UpdateExam = ({ isUpdateModal, setUpdateModal, exam }: any) => {
  const [updateExam, setUpdateExam] = useState<any>({});
  const { setAllExams } = useContext(DataContext);
  const onChange = (e: any) => {
    let name = e.target.name;
    let value = e.target.value;
    setUpdateExam((prev: any) => {
      return { ...prev, [name]: value };
    });
  };
  useEffect(() => {
    setUpdateExam(exam);
  }, [exam]);
  const onHandleSubmit = async (e: any) => {
    e.preventDefault();
    let file = e.target.file.files[0];
    let formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "quiz_preset");
    let { data } = await axios.post(
      "https://api.cloudinary.com/v1_1/dfpmgykgr/image/upload",
      formData,
    );

    updateExamById({...updateExam,thumbnail:data?.url})
      .then((res: any) => {
        setUpdateModal(false);
        setUpdateExam({});
        toast.success("Successfully Updated");
        setAllExams((prev: any) => {
          return prev.map((e: any) => {
            return e?.id === res?.id ? {...updateExam,thumbnail:data?.url} : e;
          });
        });
        setUpdateModal(false);
      })
      .catch((error: any) => toast.error(error?.response?.data?.errorMsg));
  };
  return (
    <form
      onSubmit={onHandleSubmit}
      className={`*:mt-4  flex flex-col gap-2 absolute w-1/3 rounded-xl border-2 p-8 pt-3 bg-white transition-all duration-500 ease-in-out ${
        isUpdateModal ? "top-20" : "-top-200"
      } left-1/3`}
    >
      <div className="flex justify-between items-center">
        <div className="pr-6"></div>
        <h3 className="text-center font-semibold text-2xl ">Update Exam</h3>
        <ImCross
          size={30}
          className="p-2 hover:bg-primary-100 cursor-pointer"
          onClick={() => setUpdateModal(false)}
        />
      </div>
      <div>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          required
          className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Enter the title"
          name="title"
          onChange={onChange}
          value={updateExam?.title}
        />
      </div>
      <div>
        <label htmlFor="hours">Duration</label>
        <input
          type="number"
          required
          min={0}
          className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
          placeholder="Duration in minutes"
          name="duration"
          onChange={onChange}
          value={updateExam?.duration}
        />
      </div>
      <div>
        <label htmlFor="status">Status</label>
        <br />
        <select
          className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
          name="status"
          required
          value={updateExam?.status}
          onChange={onChange}
          id="title"
        >
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>
      <div>
        <label htmlFor="file">Thumbnail</label>
        <input
          type="file"
          required
          className="file:bg-primary-500 file:py-1 file:px-3 file:rounded-md file:text-white  file:cursor-pointer w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600 "
          name="file"
          accept="image/* "
        />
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
  );
};
export default UpdateExam;
