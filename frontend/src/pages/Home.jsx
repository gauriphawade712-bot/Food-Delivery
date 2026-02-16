import { useNavigate } from "react-router-dom";
import "../App.css";

function Home(){

  const navigate = useNavigate();

  return (
    <div 
      className="home"
      style={{
        background: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1550547660-d9450f859349') center/cover no-repeat"
      }}
    >
      <h1>Delicious Food Delivered Fast 🚀</h1>
      <button onClick={()=>navigate("/menu")}>Order Now</button>
    </div>
  )
}

export default Home;
