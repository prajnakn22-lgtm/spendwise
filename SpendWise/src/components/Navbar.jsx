
import { NavLink } from "react-router";
import { useExpenses } from "../context/ExpenseContext";

function Navbar() {

  const { remaining } = useExpenses();

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (

    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">

      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">

        <h1 className="text-xl font-bold text-indigo-600">
          SpendWise
        </h1>

        <nav className="flex items-center gap-2">

          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/analytics" className={linkClass}>
            Analytics
          </NavLink>

        </nav>

        <div className={`text-sm font-semibold px-3 py-2 rounded-full ${
          remaining < 500
            ? "bg-red-100 text-red-700"
            : "bg-green-100 text-green-700"
        }`}>
          Remaining: ₹{remaining}
        </div>

      </div>

    </header>
  );
}

export default Navbar;
