import CahiCard from "./components/CahiCard";
import Counter from "./components/Counter";
import type { chai } from "./type";
import ChaiList from "./components/ChaiList";
import OrderForm from "./components/OrderForm";
import Card from "./components/Card";

const menue : chai[] = [
    { id : 1 , name : "Masala" , price : 25 },
    { id : 2 , name : "Ginger" , price : 30 },
    { id : 3 , name : "Lemon" , price : 15 },
]

export default function ReactWithTs(){
    return(
        <>
        <div>
            <h1>Vite + React</h1>
        </div>
        <CahiCard name="Ginger Chai" price={25} isSpecial/>
        <CahiCard name="Masala Chai" price={30} isSpecial/>
          
        <Counter/>
        <ChaiList  items={menue}/>
        <div>
            <OrderForm onSubmit={(order) => {
                console.log("placed" , order.name , order.cups )
            }}/>
        </div>

        <div>
            <Card title="Chai Our Code" footer={<button>Order Now</button>}/>
        </div>
        </>
    )
}