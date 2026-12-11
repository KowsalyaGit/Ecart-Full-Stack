
import { Link, useNavigate } from "react-router-dom";
import Search from "./Search";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Header = ({ cartItems }) => {
  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    navigate("/");
  };

  return (
    <nav className="navbar row align-items-center">
      <div className="col-md-2">
        <div className="navbar-brand">
          <Link to="/">
            <img width="150px" src="/images/logonew.png" alt="" />
          </Link>
        </div>
      </div>

      <div className="col-md-4">
        <Search />
      </div>

      <div className="col-md-6 d-flex justify-content-end align-items-center">
        <div className="header-actions">
          {user ? (
            <>
              <span className="text-white welcome-text">
                Welcome, {user.name}!
              </span>

              <Link to="/my-orders">My Orders</Link>

              {/* Admin-only navigation */}
              {user.role === "admin" && (
                <>
                  <Link to="/admin/dashboard">Admin Dashboard</Link>
                  <Link to="/admin/orders">Manage Orders</Link>
                </>
              )}

              <button className="btn btn-danger btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (<>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>)}

          <Link to="/cart" className="text-white">
            Cart
          </Link>

          <span id="cart_count">{cartItems.length}</span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
