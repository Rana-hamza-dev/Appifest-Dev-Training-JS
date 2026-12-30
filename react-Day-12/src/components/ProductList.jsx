import ProductCard from "./ProductCard";

function ProductList(props) {
    let filteredProducts = [];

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