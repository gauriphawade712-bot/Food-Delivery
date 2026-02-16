import { Link } from "react-router-dom";
import "../App.css";

function Navbar(){
  return (
    <div className="navbar">
      <h2>🍔 Foodie</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </div>
  )
}

export default Navbar;
