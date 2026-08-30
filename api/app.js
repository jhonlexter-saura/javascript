// Promises uses in fetching data from an API

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => {
//         if (!response.ok) {
//             throw new Error("Could not fetch data from the API");
//     }
//         return response.json();
//         })
//     .then(data => console.log(data.id))
//     .catch(error => console.error("Error fetching data:", error));



async function fetchPokemonData() {
    try {
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
            throw new Error("Could not fetch data from the API");   
        }

        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const pokemonImage = document.getElementById("pokemonSprite");
        
        pokemonImage.src = pokemonSprite;
        pokemonImage.style.display = "block";
    }
    catch (error) {
        console.error("Error fetching data:", error);
    }
}
