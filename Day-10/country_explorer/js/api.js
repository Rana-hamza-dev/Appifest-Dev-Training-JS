// fetch country data and handle api responses
export function fetchcountries(countryName){
    const url = `https://countries.dev/name/${countryName}`;
return fetch(url)
    .then(response => {
    if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
}
return response.json();
    });
}
