import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? "text-gray-800 hover:text-gray-900 rounded-md px-3 py-2"
            : 'text-gray-600 hover:text-gray-900 rounded-md px-3 py-2';

    return (
        <nav className="bg-white">
            <div className="">
                <div className="flex justify-between items-center">

                    <div className="flex item-end text-slate-600">
                        <Link to="/" className="text-gray-700 text-xl font-bold">
                            CAD - Data Tracker

                        </Link>
                        <div className="text-sm font-semibold hidden md:flex space-x-8">
                            <NavLink to="/" className={linkClass}>Data</NavLink>
                            <NavLink to="/about" className={linkClass}>About</NavLink>
                            <NavLink to="/features" className={linkClass}>Features</NavLink>
                        </div>
                    </div>

                    {/* Links */}


                    {/* Button */}
                    <div className="hidden md:block">
                        <button className="text-slate-900 px-4 py-2 mr-2 cursor-pointer rounded-lg shadow-lg hover:bg-slate-100">
                            Login
                        </button>
                        <button className="bg-black text-white px-4 py-2 cursor-pointer rounded-lg shadow-lg hover:bg-slate-700">
                            SignUp
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;