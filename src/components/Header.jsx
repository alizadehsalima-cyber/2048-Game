import { IoSunnyOutline } from "react-icons/io5";

export default function Header() {
  return (
    <div className=" relative py-5 w-full flex justify-center">
      <h1 className="font-outFit text-5xl font-extrabold text-secondary">
        2048
      </h1>
      <div className=" absolute top-0.5 right-0.5">
        <button className=" bg-background px-2 py-2 rounded-xl">
          <IoSunnyOutline />
        </button>
      </div>
    </div>
  );
}
