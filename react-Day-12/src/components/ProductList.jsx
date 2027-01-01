import ProductCard from "./ProductCard";

function ProductList(props) {
    let filteredProducts = [];
    
   const  dispatch = props.dispatch; // Access the dispatch function from props
   
    if (props.selectedCategory === "all") {
        filteredProducts = props.products;
    } else {
        filteredProducts = props.products.filter(
            product => product.category === props.selectedCategory
        );
    }

    return (
        <div>
            {filteredProducts.map((product) => (
                <ProductCard
                product={product}
                    dispatch={dispatch} // Pass the dispatch function to ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    category={product.category}
                />
            ))}
        </div>
        
    );
}

export default ProductList;