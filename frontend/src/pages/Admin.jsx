import { useEffect,useState } from "react";
import axios from "axios";

function Admin(){

  const [orders,setOrders]=useState([]);

  useEffect(()=>{
    fetchOrders();
  },[]);

  const fetchOrders = async()=>{
    try{
      const res = await axios.get("http://localhost:5000/api/order/all");
      setOrders(res.data);
    }catch{
      console.log("Error loading orders");
    }
  }

  return (
     <div style={{
    minHeight:"100vh",
    padding:"40px",
    background:"#0a1f44",   // 🔵 Plain Navy Dark Background
    color:"white"
  }}>

      <h1 style={{textAlign:"center",marginBottom:"30px"}}>
        Admin Order Panel
      </h1>

      {orders.length === 0 ? (
        <p style={{textAlign:"center"}}>No Orders Yet</p>
      ) : (
        orders.map((o,i)=>(
          <div key={o._id} style={{
            background:"rgba(0,0,0,0.7)",
            padding:"20px",
            marginBottom:"20px",
            borderRadius:"15px",
            boxShadow:"0 0 10px black"
          }}>

            <h3>Customer Info</h3>
            <p><b>Name:</b> {o.name}</p>
            <p><b>Phone:</b> {o.phone}</p>
            <p><b>Address:</b> {o.address}</p>

            <hr/>

            <h3>Payment</h3>
            <p><b>Mode:</b> {o.paymentStatus}</p>
            <p><b>Total:</b> ₹ {o.totalAmount}</p>

            <hr/>

            <h3>Ordered Items</h3>

            {o.items.map((item,idx)=>(
              <p key={idx}>
                {item.name} x {item.qty}
              </p>
            ))}

          </div>
        ))
      )}

    </div>
  )
}

export default Admin;
