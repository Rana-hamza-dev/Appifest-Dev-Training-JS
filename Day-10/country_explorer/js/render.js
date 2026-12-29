const detailsContainer = document.getElementById("country-details");
// cards details and ui states
export function renderCountries(countries,container){
    container.textContent = "";

    for (const country of countries) {

        const card = document.createElement("div");
        card.className = "country-card";

        const capital = document.createElement("p");
        capital.textContent = country.capital;

        const population = document.createElement("p");
        population.textContent = country.population;


        const flag = document.createElement("div");
        flag.textContent = country.flag;

        const name = document.createElement("h2");
        name.textContent = country.name;

        card.append(flag, name,capital,population);
        card.addEventListener("click", function () {
            const languages = country.languages.map(language => language.name);
            const currencies = country.currencies.map(currency => `${currency.name} (${currency.symbol})`);
            const timezones = country.timezones;
            const borders = country.borders;
            console.log(languages);
            console.log(country.currencies);
                detailsContainer.hidden = false;
               // using template literal to display country details
               detailsContainer.innerHTML = `
             <h2>${country.name}</h2>
             <p>Region: ${country.region}</p>
             <p>Subregion: ${country.subregion}</p>
             <p>Languages: ${languages.join(", ")}</p>
             <p>Currencies: ${currencies.join(", ")}</p>
             <p>Timezones: ${timezones.join(", ")}</p
            <p>Borders: ${borders.join(", ")}</p`;
        });
        container.append(card);
}
        }