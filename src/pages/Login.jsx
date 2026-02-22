import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Login = () => {

  const navigate = useNavigate();
  const { loginUser, userExists, setUser } = useContext(UserContext);

  const [data,setData] = useState({
    email:"",
    password:"",
    role:"user"
  });

  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!data.email || !data.password) {
      setError("Please fill in all fields");
      return;
    }

    const approvedDoctors = [
      { email: "yadav@gmail.com", password: "12345", name: "Dr. Yadav" },
      { email: "sharma@gmail.com", password: "12345", name: "Dr. Sharma" },
      { email: "gupta@gmail.com", password: "12345", name: "Dr. Gupta" }
    ];

    if (data.role === "doctor") {
      const approvedDoctor = approvedDoctors.find(
        doctor => doctor.email === data.email && doctor.password === data.password
      );

      if (approvedDoctor) {
        const doctorData = {
          name: approvedDoctor.name,
          email: approvedDoctor.email,
          role: "doctor"
        };
        setUser(doctorData);
        setError("");
        localStorage.setItem("currentUser", JSON.stringify(doctorData));
        navigate("/doctor", { state: doctorData });
        return;
      } else if (userExists(data.email)) {
        setError("Invalid password. Please try again!");
        return;
      } else {
        setError("Doctor Account Not Found - Please contact Head Office for approval and registration!");
        return;
      }
    }

    const loginSuccess = loginUser(data.email, data.password, data.role);

    if (!loginSuccess) {
      setError("Invalid email or password");
      return;
    }

    setError("");
    if(data.role === "user")
      navigate("/user",{state:data});
    else
      navigate("/doctor",{state:data});
  };

  return (
    <div style={{padding:"20px"}}>
      <h2>Login</h2>

      {error && <div style={{color:"red", marginBottom:"15px", padding:"10px", background:"#ffe0e0", borderRadius:"4px"}}>{error}</div>}

      <select onChange={(e)=>setData({...data,role:e.target.value})} style={{padding:"8px", marginBottom:"15px"}}>
        <option value="user">Login as User</option>
        <option value="doctor">Login as Doctor</option>
      </select>

      <br/><br/>

      <input placeholder="Email"
        value={data.email}
        onChange={(e)=>setData({...data,email:e.target.value})}
        style={{padding:"8px", width:"200px"}}/>
      <br/><br/>

      <input type="password" placeholder="Password"
        value={data.password}
        onChange={(e)=>setData({...data,password:e.target.value})}
        style={{padding:"8px", width:"200px"}}/>
      <br/><br/>

      <button onClick={handleLogin} style={{padding:"8px 20px", cursor:"pointer"}}>Login</button>

      <p style={{marginTop:"15px"}}>
        Don't have an account? <Link to="/signup" style={{color:"#1976d2", fontWeight:"bold"}}>Sign up here</Link>
      </p>
    </div>
  );
};

export default Login;
