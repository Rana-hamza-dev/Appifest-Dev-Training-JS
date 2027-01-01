function Cart(props) {
    const dispatch = props.dispatch; // Access the dispatch function from props
    let total = 0;

for (let i = 0; i < props.cart.length; i++) {
    total = total + (props.cart[i].price * props.cart[i].quantity);
}
return(

    <div>
        <h2>Shopping Cart</h2>
       {props.cart.map((item) => (
            <div key={item.id}>
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
                <p>Quantity: {item.quantity}</p>

            <button onClick={() =>
       { props.dispatch({
    type: "UPDATE_QUANTITY",
    payload: {
        id: item.id,
        change: 1
    }});}}>+ </button>

   <button onClick={() =>
       { props.dispatch({
    type: "UPDATE_QUANTITY",
    payload: {
        id: item.id,
        change: -1
    }});}}>- </button>


    <button onClick={() =>
       { props.dispatch({
    type: "REMOVE_FROM_CART",
    payload: {
        id: item.id
    }
});}}>Remove from Cart</button>

    


                </div>

))}
<h3>Total: ${total}</h3>
    </div>
)


}
export default Cart;
