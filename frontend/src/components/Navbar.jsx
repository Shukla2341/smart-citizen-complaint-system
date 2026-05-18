import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="bg-blue-600 text-white px-6 py-4 shadow-lg">

      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          AI Employee System
        </h1>

        <div className="space-x-6 text-lg">

          <Link
            to="/"
            className="hover:text-yellow-300"
          >
            Add Employee
          </Link>

          <Link
            to="/employees"
            className="hover:text-yellow-300"
          >
            Employee List
          </Link>

          <Link
            to="/ai"
            className="hover:text-yellow-300"
          >
            AI Recommendation
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;