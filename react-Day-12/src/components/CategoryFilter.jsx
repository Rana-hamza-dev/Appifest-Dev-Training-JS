function CategoryFilter({selectedCategory,onCategoryChange}){
    return(
        // select creates a dropdown and options creates the options in the dropdown
       <select value = {selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}>
             <option value="all">All</option>
             <option value="Electronics">Electronics</option>
             <option value="Furniture">Furniture</option>
             <option value="Accessories">Accessories</option>

       </select>

    )

}
export default CategoryFilter;