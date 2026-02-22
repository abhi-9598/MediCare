import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Signup = () => {
  const navigate = useNavigate();
  const { registerUser, userExists } = useContext(UserContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields");
      setSuccess("");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setSuccess("");
      return;
    }

    if (formData.password.length < 4) {
      setError("Password must be at least 4 characters long");
      setSuccess("");
      return;
    }

    if (userExists(formData.email)) {
      setError("Email already registered. Please login instead!");
      setSuccess("");
      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: "user"
    };

    registerUser(newUser);
    setError("");
    setSuccess("Account created successfully! Redirecting to login...");
    
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div style={{padding:"20px", maxWidth:"400px"}}>
      <h2>Create Account</h2>

      {error && <div style={{color:"red", marginBottom:"15px", padding:"10px", background:"#ffe0e0", borderRadius:"4px"}}>{error}</div>}
      {success && <div style={{color:"green", marginBottom:"15px", padding:"10px", background:"#e0ffe0", borderRadius:"4px"}}>{success}</div>}

      <input 
        placeholder="Full Name"
        value={formData.name}
        onChange={(e)=>setFormData({...formData,name:e.target.value})}
        style={{padding:"8px", width:"100%", marginBottom:"10px", boxSizing:"border-box"}}
      /><br/>

      <input 
        placeholder="Email"
        type="email"
        value={formData.email}
        onChange={(e)=>setFormData({...formData,email:e.target.value})}
        style={{padding:"8px", width:"100%", marginBottom:"10px", boxSizing:"border-box"}}
      /><br/>

      <input 
        type="password" 
        placeholder="Password"
        value={formData.password}
        onChange={(e)=>setFormData({...formData,password:e.target.value})}
        style={{padding:"8px", width:"100%", marginBottom:"10px", boxSizing:"border-box"}}
      /><br/>

      <input 
        type="password" 
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={(e)=>setFormData({...formData,confirmPassword:e.target.value})}
        style={{padding:"8px", width:"100%", marginBottom:"15px", boxSizing:"border-box"}}
      /><br/>

      <button 
        onClick={handleSignup}
        style={{padding:"8px 20px", cursor:"pointer", background:"#1976d2", color:"white", border:"none", borderRadius:"4px"}}
      >
        Create Account
      </button>
      <br/><br/>

      <p>Already have an account? <Link to="/" style={{color:"#1976d2", fontWeight:"bold"}}>Login here</Link></p>

      <p style={{color:"red", fontSize:"12px"}}>*Note: Doctor signup is not allowed. Only Admin can add doctor after verification.</p>
    </div>
  );
};

export default Signup;
