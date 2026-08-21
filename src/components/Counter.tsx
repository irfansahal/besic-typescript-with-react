import { useState } from "react"

function Counter(){
    
    const [ count , setCount ] = useState<number>(0)

    return(
        <>
        <div>
            <p>Cups Ordered : {count}</p>
            <button onClick={()=> setCount(count + 1 )}>Add More One</button>
        </div>
        </>
    )
}

export default Counter