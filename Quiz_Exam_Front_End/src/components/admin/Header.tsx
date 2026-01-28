import { FaBookReader, FaUpload, FaUser } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { useContext, useState } from "react";
import {
  updateUserProfileImage,
} from "../../service/UserService";
import toast from "react-hot-toast";
import {useSelector } from "react-redux";
import axios from "axios";
import { MdCancelPresentation, MdLogout, MdRemoveModerator } from "react-icons/md";
import { DataContext } from "../../context/AppContext";

const Header = () => {
  const [isVis, setVis] = useState(false);
  const [isImageModel, setImageModel] = useState(false);
  const [image, setImage] = useState<any>(null);
  const {userImage, setUserImage}=useContext(DataContext);
  const location = useLocation();
  let user: any = useSelector((state: any) => state.user);
  const path = location.pathname.slice(location.pathname.lastIndexOf("/") + 1);
  return (
    <header className="sticky top-0 left-0 z-20">
      <div className="w-full h-17 flex items-center relative py-3.5 px-6 justify-between bg-primary-900 text-white">
        <div className="flex items-center gap-2 logo">
          <FaBookReader size={30} className="mb-2" color="white" />
          <h2 className="text-center text-white text-2xl font-bold font-header">
            Examify
          </h2>
        </div>
        <nav className="flex gap-8">
          <ul className="flex gap-3 items-center [&_a]:px-4 [&_a]:py-2.5 [&_a]:rounded-md [&_a]:hover:bg-primary-700  text-white list-none">
            <li>
              <Link
                className={`${path === "home" && "bg-primary-700"}`}
                to="home"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${path === "exams" && "bg-primary-700"}`}
                to="exams"
              >
                Exams
              </Link>
            </li>
            <li>
              <Link
                className={`${path === "questions" && "bg-primary-700"}`}
                to="questions"
              >
                Questions
              </Link>
            </li>
            <li>
              <Link
                className={`${path === "results" && "bg-primary-700"}`}
                to="results"
              >
                Results
              </Link>
            </li>
            <li>
              <Link
                className={`${path === "students" && "bg-primary-700"}`}
                to="students"
              >
                Students
              </Link>
            </li>
          </ul>
          <div className="flex items-center">
            {userImage ? (
              <img
                src={userImage}
                className="w-11 h-11 rounded-full "
                alt=""
              />
            ) : (
              <FaUser
                className="rounded-full bg-white p-1"
                color="black"
                size={30}
              />
            )}
            <div
              onClick={() => {
                setVis(!isVis);
              }}
              className="flex px-4 hover:bg-black/20 gap-1 py-1.5 cursor-pointer rounded-md items-center"
            >
              <h4>Admin</h4>
              <IoIosArrowDown color="white" />
            </div>
          </div>
        </nav>
        {isVis && (
           <div className="menu cursor-pointer hover:font-medium rounded-3xl rounded-tr-none border-2 py-5 absolute top-13 right-25 flex flex-col min-w-60 text-center bg-white text-black *:py-2.5 *:w-full  *:hover:bg-primary-900/60 *:hover:text-white">
            <div className="flex items-center px-4 gap-1.5 border-b-2 border-t-2  hover:text-white">
              <FaUpload size={15} />
              <h4
                onClick={() => {
                  setImageModel(true);
                  setVis(false);
                }}
              >
                Upload Picture
              </h4>
            </div>
            <div className="flex items-center px-4 gap-1.5 border-b-2 hover:text-white">
              {" "}
              <MdRemoveModerator />
              <h4
                onClick={() => {
                  updateUserProfileImage({ ...user, image: "" })
                    .then(() => {
                      setUserImage("");
                      setImageModel(false);

                      setVis(false);
                    })
                    .catch((error) =>
                      toast.error(error?.response?.data?.errorMsg),
                    );
                }}
              >
                Remove Image
              </h4>
            </div>
            <div className="flex items-center px-4 gap-1.5 border-b-2 hover:text-white">
              <MdLogout />
              <h4
                onClick={() => {
                  sessionStorage.removeItem("token");
                  window.location.reload();
                }}
              >
                Logout
              </h4>
            </div>
            <div onClick={() => setVis(false)} className="flex items-center px-4 gap-1.5 border-b-2 hover:text-white">
              <MdCancelPresentation />
              <h4>Cancel</h4>
            </div>
          </div>
        )}
      </div>
      <div
        className={`absolute w-1/3 z-10 left-100 bg-white ${
          isImageModel ? "top-0" : "-top-150"
        } rounded-lg border-2 p-5 transition-all ease-in-out duration-300`}
      >
        <form
          onSubmit={async (e: any) => {
            e.preventDefault();
            let file = e.target.file.files[0];
            if (file) {
              let formData = new FormData();
              formData.append("file", file);
              formData.append("upload_preset", "quiz_preset");
              let { data } = await axios.post(
                "https://api.cloudinary.com/v1_1/dfpmgykgr/image/upload",
                formData,
              );

              updateUserProfileImage({...user,image:data?.url})
                .then((res) => {
                  setUserImage(res?.image)
                  setImageModel(false);
                })
                .catch((error) => toast.error(error?.response?.data?.errorMsg));
            }
          }}
          className="flex flex-col gap-5 justify-center items-center w-full"
        >
          <header>
            <h2 className="text-center text-2xl font-semibold">
              Upload Profile
            </h2>
          </header>
          <div className="rounded-full w-63 h-63 border-2 ">
            {image ? (
              <img className="w-full h-full rounded-full" src={image} alt="" />
            ) : (
              <FaUser
                className="w-full rounded-full p-3"
                color="blue"
                size={250}
              />
            )}
          </div>

          <input
            className="w-full file:text-white file:bg-sky-500 file:py-1 file:px-4 file:rounded"
            type="file"
            name="file"
            accept="image/*"
            onChange={(e: any) =>
              setImage(URL.createObjectURL(e.target.files[0]))
            }
          />

          <button
            className="w-full text-white bg-primary-900 py-2 rounded-lg"
            type="submit"
          >
            Upload
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
