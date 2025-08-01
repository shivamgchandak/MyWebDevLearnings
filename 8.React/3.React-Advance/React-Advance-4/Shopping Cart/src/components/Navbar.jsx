import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Navbar = () => {

  const {cart} = useSelector((state) => state);

  return(
    <div>

    <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto">

      <NavLink to={"/"}>
        <div className="ml-5">
        <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="Logo" className="h-16"/>
        </div>
      </NavLink>

      <div className="flex items-center font-md text-slate-200 mr-5 space-x-6">

        <NavLink to={"/"}>
          <p>Home</p>
        </NavLink>

        <NavLink to={"/cart"}>
          <div className="relative">
            <FaShoppingCart className="2xl"/>
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-blue-500 text-xs w-4 h-4 flex 
              justify-center items-center animate-bounce rounded-full">{cart.length}</span>
            )}
          </div>
        </NavLink>
        
      </div>

    </nav>

    </div>
  )
};

export default Navbar;
