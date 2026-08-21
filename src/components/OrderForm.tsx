import React, { useState } from "react"

interface OrderFormProps {
   onSubmit(order : { name : string ; cups : number }): void 
}

export default function OrderForm({onSubmit} : OrderFormProps ){
    
    const [ name , setName ] = useState<string>("masala");
    const [ cups , setCups ] = useState<number>(1);
    
    const submitHandeler = (e : React.SubmitEvent<HTMLFormElement>) => {
       e.preventDefault();
       onSubmit({name , cups})
    }

    return(
     <form onSubmit={submitHandeler}>
        <label>For Name :</label>
        <input 
         value={name}
         onChange={(e : React.ChangeEvent<HTMLInputElement>) => 
            setName(e.target.value)}
        />

        <label>For Cups :</label>
        <input 
        value={cups}
        onChange={(e : React.ChangeEvent<HTMLInputElement>) => 
            setCups(Number(e.target.value || 0))}
        />
        <button type="submit">Submit here</button>
     </form>
    )
}