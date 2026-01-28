import { useContext, useState } from "react";
import { DataContext } from "../../context/AppContext";
import { ImCross } from "react-icons/im";
import { addExamService } from "../../service/ExamService";
import toast from "react-hot-toast";
import axios from "axios";

const AddExam = ({ isAddModal, setAddModal }: any) => {
  let initial = {
    title: "",
    dateOfInactive: "",
    duration: "",
    thumbnail: "",
    status: "ACTIVE",
  };
  const [addExam, setAddExam] = useState<any>(initial);
  const { setAllExams } = useContext(DataContext);
  const onChange = (e: any) => {
    let name = e.target.name;
    let value = e.target.value;
    setAddExam((prev: any) => {
      return { ...prev, [name]: value };
    });
  };
  const onHandleSubmit =async (e: any) => {
    e.preventDefault();
    let file=e.target.file.files[0];
              let formData = new FormData();
              formData.append("file", file);
              formData.append("upload_preset", "quiz_preset");
              let { data } = await axios.post(
                "https://api.cloudinary.com/v1_1/dfpmgykgr/image/upload",
                formData,
              );
    addExamService({
      ...addExam,
      thumbnail:data?.url,
    })
      .then((res) => {
        toast.success("Successfully Added");
        setAddModal(false);
        setAddExam(initial);
        setAllExams((prev: any) => {
          return [...prev, res];
        });
        setAddModal(false);
      })
      .catch((error) => toast.error(error?.response?.data?.errorMsg));
  };
  return (
    <form
      onSubmit={onHandleSubmit}
      className={`*:mt-4  flex flex-col gap-2 absolute w-1/3 rounded-xl border-2 p-8 pt-3 bg-white transition-all duration-500 ease-in-out ${
        isAddModal ? "top-20" : "-top-200"
      } left-1/3`}
    >
      <div className="flex justify-between items-center">
        <div className="pr-5"></div>
        <h3 className="text-center font-semibold text-2xl ">Add Exam</h3>
        <ImCross
          size={30}
          className="p-2 hover:bg-primary-100 cursor-pointer"
          onClick={() => setAddModal(false)}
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
          value={addExam?.title}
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
          value={addExam?.duration}
        />
      </div>
      <div>
        <label htmlFor="status">Status</label>
        <br />
        <select
          className="w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600"
          name="status"
          required
          value={addExam?.status}
          onChange={onChange}
          id="title"
        >
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>
      <div>
        <label htmlFor="dateOfInactive">Active till</label>
        <input
          type="date"
          required
          className="file:bg-primary-500 file:py-1 file:px-3 file:rounded-md file:text-white  file:cursor-pointer w-full p-3 rounded-md border-2 outline-primary-700 border-primary-600 "
          name="dateOfInactive"
          onChange={onChange}
        />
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
          Add
        </button>
      </div>
    </form>
  );
};
export default AddExam;
