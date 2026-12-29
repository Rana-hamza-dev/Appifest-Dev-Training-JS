//element captured for input
const searchInput = document.getElementById("search-input")
const statusElement = document.getElementById("status")
const container = document.getElementById("countries-container")
const regionFilter = document.getElementById("region-filter");
//connect everything and handle application events
import { fetchcountries } from "./api.js";
import { setupSearch } from "./search.js";
import { renderCountries } from "./render.js";
import { filterRegion } from "./filter.js";

let countriesData = [];


    function handleSearch(countryName){
    if (!countryName.trim()) {
        statusElement.textContent = "";
        return;
    }
    statusElement.textContent = "Loading...";
    container.textContent = "";

fetchcountries(countryName)
   .then(data => {
   console.log(data);
   console.log(data[0].capital);
   console.log(data[0]);
    if (data.length === 0) {
        statusElement.textContent = "No results found.";
        return;
    }
    countriesData = data;
    statusElement.textContent = "";
    const filteredCountries = filterRegion(data, regionFilter.value);
    renderCountries(filteredCountries, container);
})
    .catch(error => {
        statusElement.textContent = error.message;
        console.log(error.message);
    });
    }
    setupSearch(searchInput, handleSearch);

    regionFilter.addEventListener("change", function () {
       const filteredCountries =  filterRegion(countriesData, regionFilter.value);
        renderCountries(filteredCountries, container);
        console.log("Selected region:", regionFilter.value);
console.log("Country region:", countriesData[0]?.region);
});

   
