function ProductCard(props){

   

    return(
        <div>
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <p>{props.category}</p>

             <button onClick={() =>
   props.dispatch({
    type: "ADD_TO_CART",
    payload: props.product
})}>
Add to Cart
</button>
            </div>
    
    )
}


export default ProductCard;