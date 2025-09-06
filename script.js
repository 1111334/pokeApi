//puntatori
//parte sinistra
const img = document.getElementById("img"); //img generata
const namePokemon = document.getElementById("namePokemon"); //nome del pokemon specifico che apprirà ad ogni img
const randomBtn = document.getElementById("randomBtn"); //button randomico per pokemon che stamperà img e name

//parte destra
const numberPokemon = document.getElementById("numberPokemon"); //valore --> (id) del pokemon
const buttons = document.querySelectorAll("#dive button"); //'array' dei button
const enterBtn = document.getElementById("enterBtn"); //button aggiungi che stamperà il tutto (img,name)


//itera per ogni button
buttons.forEach((button) => {
    //al click il numero del pokemon (id) 
    //verrà aggiunto all'input text
    button.addEventListener("click", () => {
        numberPokemon.value += button.value;
    });
});

//resetta 'pulisce' tutto
img.textContent = '';
//al click prendiamo tutti i pokemon tramite il valore --> (id)
enterBtn.addEventListener("click", () => {
    const pokemonNumber = numberPokemon.value;

    //fetch che ci darà tutti i pokemon
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNumber}`)
        //se tutto va bene dai il json
        .then((response) => response.json())
        //dopo creiamo l'img che verrà generata al click
        .then((pokemon) => {

            //creazione img
            const imgPokemon = document.createElement("img");
            //e viene stampata tramite i suoi 'parametri'
            imgPokemon.src = pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default;
            //ripuliamo il tutto cosi scegliendo un altro numero
            //scompare la precedente e appare la seguente
            img.textContent = '';

            // 'aggiunge'
            img.appendChild(imgPokemon);

            //modifichiamo la classe e diamo una larghezza di 300px
            //che ingrandirà l'img
            imgPokemon.className = "w-[300px]";

            //modifichiamo il testo rendendolo maiuscolo
            namePokemon.textContent = pokemon.name.toUpperCase();
        });
    //ripuliamo il valore --(id) cosi da poter riscrivere dinuovo
    //il numero desiderato senza dover cancellare manualmente
    numberPokemon.value = '';
});

//evento al click del button random
randomBtn.addEventListener('click', () => {
    //genera un numero randomico fino a 1025
    const randomId = Math.floor(Math.random() * 1025) + 1;
    //attraversa la fetch e tramite il random darà ogni pokemon
    fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
        .then((response) => response.json())
        .then((pokemon) => {
            const imgPokemon = document.createElement("img");
            imgPokemon.src = pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default;

            img.textContent = '';
            img.appendChild(imgPokemon);

            imgPokemon.className = "w-[300px]";
            namePokemon.textContent = pokemon.name.toUpperCase();
        });


});









