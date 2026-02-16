import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "../App.css";

const foods = [
 {name:"Pizza",price:200,image:"https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_hybrid&w=740&q=80"},
 {name:"Burger",price:150,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc0CP3KOXcs5-Fjf4ZlS3YiWBb_a3Mmg7M7g&s"},
 {name:"Pasta",price:180,image:"https://media.istockphoto.com/id/1325172440/photo/spaghetti-alla-puttanesca-italian-pasta-dish-with-tomatoes-black-olives-capers-anchovies-and.jpg?s=612x612&w=0&k=20&c=ieMxGg7flhSltOMDpuLZINAWYT2W2WDjJTlwoUWuwH4="},
 {name:"Fries",price:120,image:"https://images.unsplash.com/photo-1576107232684-1279f390859f"},
 {name:"Sandwich",price:130,image:"https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/veg-grilled-sandwich-recipe.jpg"},
 {name:"Noodles",price:170,image:"https://images.unsplash.com/photo-1585032226651-759b368d7246"},
 {name:"Biryani",price:250,image:"https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01.jpg"},
 {name:"Ice Cream",price:90,image:"https://upload.wikimedia.org/wikipedia/commons/2/2e/Ice_cream_with_whipped_cream%2C_chocolate_syrup%2C_and_a_wafer_%28cropped%29.jpg"},
 {name:"Cake",price:200,image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587"},
 {name:"Coffee",price:80,image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"},
 {name:"Paneer",price:220,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa7bWlz76GYW8vfwQ1nJ6PxwX2oOk7SI3CHA&s"},
 {name:"Rolls",price:160,image:"https://ministryofcurry.com/wp-content/uploads/2019/10/paneer-kathi-rolls-1-1.jpg"},
 {name:"Tacos",price:140,image:"https://media.istockphoto.com/id/1333647378/photo/homemade-american-soft-shell-beef-tacos.jpg?s=612x612&w=0&k=20&c=ZHhpFNbH_BO4MaXzmcKLjC4cPRptdXlp6IVUfs1sBEs="},
 {name:"Dosa",price:100,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi0Mi5gYVG04bU5vJw4no3MU8RUCiA1FLqkA&s"},
 {name:"Momos",price:130,image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTrS0ivnCYvD5MnoAP32sqZKPKu60jYKlLqA&s"},
 {name:"Sushi",price:300,image:"https://images.unsplash.com/photo-1579584425555-c3ce17fd4351"},
 {name:"Salad",price:110,image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c"}
];

function Menu(){

  const {cart,setCart} = useContext(AppContext);
  const [selectedQty,setSelectedQty] = useState({});

  const handleQtyChange = (name,qty)=>{
    setSelectedQty({...selectedQty,[name]:Number(qty)});
  };

  const addToCart = (food)=>{
    const qty = selectedQty[food.name] || 1;

    const existing = cart.find(item => item.name === food.name);

    if(existing){
      setCart(cart.map(item =>
        item.name === food.name
        ? {...item, qty:item.qty + qty}
        : item
      ));
    } else {
      setCart([...cart,{...food,qty}]);
    }
  };

  return (
    <div className="menu" style={{
      background:"linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0') center/cover no-repeat",
      minHeight:"100vh",
      padding:"40px"
    }}>

      <h1 style={{color:"white"}}>Our Menu</h1>

      <div className="food-grid">
        {foods.map((food,i)=>(
          <div className="food-card" key={i}>
            <img src={food.image}/>
            <h3>{food.name}</h3>
            <p>₹ {food.price}</p>

            <select onChange={(e)=>handleQtyChange(food.name,e.target.value)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>

            <button onClick={()=>addToCart(food)}>Add to Cart</button>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Menu;
