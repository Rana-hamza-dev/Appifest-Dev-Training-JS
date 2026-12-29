//debouncing and search logic
export function debounce(callback,delay){
let timer ;
//every time the user types, that returned function will execute. It can access the timer variable from its outer function through a closure.
return function (countryName){
    clearTimeout(timer);
    timer = setTimeout(() => {
        callback(countryName);
    },delay);
}
}


export function setupSearch(searchInput,onSearch){
    const debouncedSearch = debounce((countryName) => onSearch(countryName), 450);
    searchInput.addEventListener("input", function () {
        debouncedSearch(searchInput.value);

});

}