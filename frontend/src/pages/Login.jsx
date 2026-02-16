import { useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login(){

  const {setUser} = useContext(AppContext);
  const navigate = useNavigate();

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login = async()=>{
    try{
      const res = await axios.post("http://localhost:5000/api/auth/login",{email,password});
      setUser(res.data.user);
      alert("Login Success");
      navigate("/");
    }catch{
      alert("Login Failed");
    }
  }

  return (
    <div 
      className="auth-container"
      style={{ background:"#0a1f44" }}   // 🔵 Dark Plain Background
    >
      <div className="auth-card">
        <h2>Login</h2>

        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

        <button onClick={login}>Login</button>

        <p onClick={()=>navigate("/register")}>Don't have account? Register</p>
      </div>
    </div>
  )
}

export default Login;
