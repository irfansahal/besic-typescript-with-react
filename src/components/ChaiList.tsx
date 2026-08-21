import type { chai } from "../type"
import CahiCard from "./CahiCard"

interface ChaiListProps {
    items : chai[]
}

export default function ChaiList({items} : ChaiListProps){
    return(
        <div>
            {items.map((chai)=> (
                <CahiCard
                key={chai.id}
                name={chai.name}
                price={chai.price}
                isSpecial={chai.price > 20}
                />
            ))}
        </div>
    )
}