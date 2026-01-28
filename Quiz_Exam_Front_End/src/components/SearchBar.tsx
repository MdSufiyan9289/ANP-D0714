import { IoSearch } from "react-icons/io5";

const SearchBar = ({title}:any) => {
  return (
    <div className="flex items-center gap-1 justify-end w-1/4">
      <div className="w-full rounded-lg flex items-center gap-2 bg-white border py-2 px-3">
        <IoSearch />
        <input
          type="text"
          className="w-full border-none outline-none placeholder:text-gray-500 text-black"
          placeholder={`Search ${title}...`}
        />
      </div>
      <div className="p-2 cursor-pointer bg-purple-400 rounded-lg">
        <IoSearch color="white" size={25} />
      </div>
    </div>
  );
};

export default SearchBar;
