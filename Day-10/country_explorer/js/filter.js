// region filtering
export function filterRegion(countries,selectedregion){
    if(selectedregion==="all"){
        return countries;
    }
    return countries.filter(country => {
    return country.region === selectedregion
});


}
