interface ChaiCardProp {
    name : string;
    price : number;
    isSpecial : boolean;
}

export default function CahiCard({ name , price , isSpecial = true }: ChaiCardProp){  
    return(
      <article>
        <h2>
            {name} { isSpecial && <span>⭐</span>}
        </h2>
        <p>{ price }</p>
      </article>
    )
}