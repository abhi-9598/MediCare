import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const { user, logoutUser } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path ? "#ffffff" : "white";

  return (
    <div style={{background:"#1976d2",padding:"15px",color:"white"}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: user ? "10px" : "0"}}>
        <h2 style={{margin: "0"}}>MediCare+</h2>

        <div>
          {user ? (
            <div style={{display:"flex", alignItems:"center", gap:"15px"}}>
              <span style={{fontSize:"16px"}}>Welcome, <strong>{user.name}</strong> ({user.role})</span>
              <button 
                onClick={handleLogout}
                style={{padding:"8px 15px", background:"white", color:"#1976d2", border:"none", borderRadius:"4px", cursor:"pointer", fontWeight:"bold"}}
              >
                Logout
              </button>
            </div>
          ) : (
            <div>
              <Link to="/" style={{marginRight:"15px",color:"white"}}>Login</Link>
              <Link to="/signup" style={{color:"white"}}>Signup</Link>
            </div>
          )}
        </div>
      </div>

       {user && user.role === "user" && (
        <div style={{display:"flex", gap:"20px", borderTop:"1px solid rgba(255,255,255,0.3)", paddingTop:"10px"}}>
          <Link 
            to="/user" 
            style={{
              color: isActive("/user"),
              textDecoration:"none",
              fontSize:"16px",
              fontWeight: location.pathname === "/user" ? "bold" : "normal",
              borderBottom: location.pathname === "/user" ? "2px solid white" : "none",
              paddingBottom: location.pathname === "/user" ? "5px" : "0"
            }}
          >
            Home
          </Link>
          <Link 
            to="/my-appointments" 
            style={{
              color: isActive("/my-appointments"),
              textDecoration:"none",
              fontSize:"16px",
              fontWeight: location.pathname === "/my-appointments" ? "bold" : "normal",
              borderBottom: location.pathname === "/my-appointments" ? "2px solid white" : "none",
              paddingBottom: location.pathname === "/my-appointments" ? "5px" : "0"
            }}
          >
            My Appointments
          </Link>
        </div>
      )}

      {user && user.role === "doctor" && (
        <div style={{display:"flex", gap:"20px", borderTop:"1px solid rgba(255,255,255,0.3)", paddingTop:"10px"}}>
          <Link 
            to="/doctor" 
            style={{
              color: isActive("/doctor"),
              textDecoration:"none",
              fontSize:"16px",
              fontWeight: location.pathname === "/doctor" ? "bold" : "normal",
              borderBottom: location.pathname === "/doctor" ? "2px solid white" : "none",
              paddingBottom: location.pathname === "/doctor" ? "5px" : "0"
            }}
          >
            Dashboard
          </Link>
          <Link 
            to="/my-appointments" 
            style={{
              color: isActive("/my-appointments"),
              textDecoration:"none",
              fontSize:"16px",
              fontWeight: location.pathname === "/my-appointments" ? "bold" : "normal",
              borderBottom: location.pathname === "/my-appointments" ? "2px solid white" : "none",
              paddingBottom: location.pathname === "/my-appointments" ? "5px" : "0"
            }}
          >
            Appointments
          </Link>
        </div>
      )}
    </div>
  );
};

export default Header;
