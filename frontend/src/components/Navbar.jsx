import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Smart Complaint System</h2>

      <div className="nav-links">
        <Link to="/">Register Complaint</Link>
        <Link to="/list">View Complaints</Link>
        <Link to="/ai">AI Analysis</Link>
      </div>
    </nav>
  );
}

export default Navbar;