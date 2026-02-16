import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart(){

  const {cart,user} = useContext(AppContext);
  const navigate = useNavigate();

  const [paymentMode,setPaymentMode] = useState("");
  const [showForm,setShowForm] = useState(false);
  const [confirmed,setConfirmed] = useState(false);

  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");
  const [address,setAddress] = useState("");

  const total = cart.reduce((a,b)=>a+(b.price * b.qty),0);

  const handlePlaceOrder = ()=>{
    if(!user){
      alert("Please login first");
      navigate("/login");
      return;
    }

    if(!paymentMode){
      alert("Select Payment Mode");
      return;
    }

    setShowForm(true);
  }

  const confirmOrder = async()=>{
    try{

      // 🔥 IMPORTANT FIX — qty → quantity
      const formattedItems = cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.qty
      }));

      await axios.post("http://localhost:5000/api/order/place",{
        userId:user._id,
        name:name,
        phone:phone,
        address:address,
        items:formattedItems,
        totalAmount:total,
        paymentStatus:paymentMode
      })

      setConfirmed(true);

    }catch{
      alert("Order Failed");
    }
  }

  return (
    <div 
      style={{
        padding:"40px",
        minHeight:"100vh",
        background:"#0a1f44",
        color:"white"
      }}
    >

      <h2>Your Cart</h2>

      {cart.map((item,i)=>(
        <p key={i}>
          {item.name} x {item.qty} = ₹ {item.price * item.qty}
        </p>
      ))}

      <h3>Total: ₹ {total}</h3>

      {!showForm && !confirmed && (
        <div>

          <h3>Select Payment Mode</h3>

          <label>
            <input type="radio" name="pay" value="Cash"
              onChange={(e)=>setPaymentMode(e.target.value)} />
            Cash
          </label>

          <br/>

          <label>
            <input type="radio" name="pay" value="UPI"
              onChange={(e)=>setPaymentMode(e.target.value)} />
            UPI
          </label>

          <br/>

          <label>
            <input type="radio" name="pay" value="Online"
              onChange={(e)=>setPaymentMode(e.target.value)} />
            Online
          </label>

          <br/><br/>

          <button onClick={handlePlaceOrder} style={{padding:"10px",background:"orange"}}>
            Place Order
          </button>

        </div>
      )}

      {showForm && !confirmed && (
        <div style={{marginTop:"20px"}}>

          <h3>Delivery Info</h3>

          <input placeholder="Name" onChange={e=>setName(e.target.value)} /><br/><br/>
          <input placeholder="Phone" onChange={e=>setPhone(e.target.value)} /><br/><br/>
          <textarea placeholder="Address" onChange={e=>setAddress(e.target.value)} /><br/><br/>

          <button onClick={confirmOrder} style={{padding:"10px",background:"green",color:"white"}}>
            Submit Order
          </button>

        </div>
      )}

      {confirmed && (
        <div style={{marginTop:"20px"}}>
          <h2>Order Confirmed ✅</h2>

          {cart.map((item,i)=>(
            <p key={i}>
              {item.name} x {item.qty}
            </p>
          ))}

          <button onClick={()=>navigate("/menu")} style={{padding:"10px",background:"orange"}}>
            Back to Menu
          </button>
        </div>
      )}

    </div>
  )
}

export default Cart;
