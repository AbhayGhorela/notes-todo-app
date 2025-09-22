import { NavLink } from "react-router-dom";
import ThemeBtn from "./ThemeBtn";

const Header = () => {
  return <div className="min-w-full h-15 px-5 bg-gray-900 backdrop-blur-md flex justify-between items-center">
    <div className=" text-white font-bold lg:text-2xl text-xl flex gap-8">
      <NavLink to='/' className={({isActive})=>`${isActive?'text-emerald-300':'text-white'}`}>Todo's</NavLink>
      <NavLink to='/notes' className={({isActive})=>`${isActive?'text-emerald-300':'text-white'}`}>Notes</NavLink>
    </div>
    <ThemeBtn/>
  </div>;
};

export default Header;
