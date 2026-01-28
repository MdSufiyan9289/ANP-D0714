import { FaFileSignature } from "react-icons/fa";

const Card = ({data}:any) => {
  return (
    <div key={data?.title} className="p-5 flex flex-col w-[28%] min-h-40 rounded-md bg-white shadow-md
       hover:scale-105 transition-all ease-in-out duration-300
    ">
      <div className=" flex justify-between w-full">
        <div className="flex gap-2">
          {data?.icon}
          <div>
            <h2 className="text-xl font-semibold">{data?.total}</h2>
            <h4 className="font-semibold">Total {data?.title}</h4>
          </div>
        </div>
       <div className="rounded-full bg-gray-300 p-3 pr-2.5 pl-3.5">
         <FaFileSignature color="white" size={42} />
       </div>
      </div>
      <p className="w-2/3">{data?.content}</p>
    </div>
  );
};

export default Card;
