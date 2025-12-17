let resultBox = document.getElementById('box');
let pokemon = prompt('Enter your favourite pokemon')
 axios({
    method:'get',
    url:`https://pokeapi.co/api/v2/pokemon/${pokemon}`
}).then(res=> {let src = res.data.sprites.other.home.front_default;
let image = document.createElement('img');
image.src = src;
image.alt = `${pokemon} image`;
resultBox.appendChild(image);
})
.catch(err=>
    {
        resultBox.textContent = `Oops! Pokémon ${pokemon} not found.`;
        console.error(err)
    })
