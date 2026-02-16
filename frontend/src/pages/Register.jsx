import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register(){

  const navigate = useNavigate();

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const register = async()=>{
    try{
      await axios.post("http://localhost:5000/api/auth/register",{name,email,password});
      alert("Registered Successfully");
      navigate("/login");
    }catch{
      alert("Register Failed");
    }
  }

  return (
     <div 
      className="auth-container"
      style={{ background:"#0a1f44" }}   // 🔵 Dark Plain Background
    >
      <div className="auth-card">
        <h2>Register</h2>

        <input placeholder="Name" onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

        <button onClick={register}>Register</button>

        <p onClick={()=>navigate("/login")}>Already have account? Login</p>
      </div>
    </div>
  )
}

export default Register;
