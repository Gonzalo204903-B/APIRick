const grid = document.querySelector("#grid"); //Crea una variable grid que toma el elemento del ID GRID

async function getCharacters() { //Funcion asincrona que tomaria elementos de la API
  try { //Se intenta realizar una accion de codigo
    const res = await fetch("https://rickandmortyapi.com/api/character"); //Se obtiene un dato de la API sin obstruir el funcionamiento del programa
    const data = await res.json(); //Convierte los datos guardados en res como objetos de tipo JSON

    data.results.forEach(character => { //Por cada personaje obtenido en la consulta de la API se realiza algo
      const card = document.createElement("div"); //Crea un elemento de tipo div que se usara para almacenar datos de la api y agregarlos a la pagina
      card.classList.add("card"); //Añade un elemento con la clase card a la pagina web


      //Al elemento con la clase card se agregara elementos de la API haciendo referencia a sus metodos de la API
      card.innerHTML = `
        <img src="${character.image}" alt="${character.name}">
        <h3>${character.name}</h3>
        <p>${character.species}</p>
        <p>${character.status}</p>
      `;

      grid.appendChild(card); //Por ultimo al elemento con el ID "grid" se le agregara como hijo el elemento de la clase card en el html
    });

  } catch (error) { //En caso de dar error
    console.error("Error:", error);
  }
}

getCharacters(); //Se llama a la funcion