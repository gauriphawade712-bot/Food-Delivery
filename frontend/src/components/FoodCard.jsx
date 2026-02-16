import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function FoodCard({food}){

  const {addToCart} = useContext(AppContext);

  return (
    <div style={{border:"1px solid grey",padding:"10px",margin:"10px"}}>
      <img src={food.image} width="150"/>
      <h3>{food.name}</h3>
      <p>₹ {food.price}</p>
      <button onClick={()=>addToCart(food)}>Add to Cart</button>
    </div>
  )
}

export default FoodCard;
