import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../app/store";
import { clearUserDetails } from "../../features/user/userSlice";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const isAuthenticated = useSelector(
    (state: RootState) => state.user.isAuthenticated
  );

  const userDetails = useSelector((state:RootState) => state.user.userDetails);

  const toggleDrawer = () => {
    setIsOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    dispatch(clearUserDetails());
    closeDrawer();
    navigate("/login");
  };

  return (
    <>
      {isAuthenticated && (
        <header className="topbar">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleDrawer}
            aria-label="Open menu"
          >
            <i className="bi bi-list"></i>
          </button>

          <Link className="brand" to="/dashboard" onClick={closeDrawer}>
            To Do Board
          </Link>
          

          <div className="spacer"></div>

          <p>Welcome! <span className="muted">{userDetails?.username}</span></p>
        </header>
      )}

      {isAuthenticated && isOpen && (
        <div className="backdrop" onClick={closeDrawer}></div>
      )}

      {isAuthenticated && (
        <aside className={`drawer ${isOpen ? "open" : ""}`}>
          <div className="drawer-head">
            <span>Menu</span>
            <button
              type="button"
              className="icon-btn close-btn"
              onClick={closeDrawer}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="drawer-links">
            <Link to="/dashboard" onClick={closeDrawer}>
              Dashboard
            </Link>

            <Link to="/profile" onClick={closeDrawer}>
              Profiles
            </Link>

            {
              userDetails?.role === "ADMIN" &&
              <Link to="/admin" onClick={closeDrawer}>
                Admin
                </Link>

            }

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>

        
          </nav>

   
        </aside>
      )}
    </>
  );
}

export default Navbar;