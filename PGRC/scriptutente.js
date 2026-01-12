//ho inserito questa funzione per prendere l'utente loggato dal session storage per avere la variabile
//utenteloggato (e per vari debug) da inserire nella navbar
function verificaAccesso() {
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  if (utenteLoggato) {
    document.getElementById(
      "nomeUtente"
    ).innerText += ` ${utenteLoggato.nome} ${utenteLoggato.cognome}`;
    console.log("Utente attualmente loggato:", utenteLoggato);
  }
  document.getElementById("nomeUtenteNav").innerText = `${
    utenteLoggato.nome.charAt(0).toUpperCase() + utenteLoggato.nome.slice(1)
  }`;
}
//funzione uguali a quella della home, con la variante del pulsante aggiungi al ricettario
function cercaRicetta() {
  const query = document.getElementById("cercaInput").value;
  if (query.trim() === "") {
    const tabellaRicette = document.getElementById("tabellaRicette");
    tabellaRicette.innerHTML = ""; // Svuota la tabella
    return; // Esce dalla funzione
  }

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      const tabellaRicette = document.getElementById("tabellaRicette");

      if (data.meals) {
        tabellaRicette.innerHTML = "";
        data.meals.forEach((meal) => {
          var ingredientiHtml = "";
          for (let i = 1; i <= 20; i++) {
            if (meal[`strIngredient${i}`]) {
              ingredientiHtml += `
                    <li>${meal[`strIngredient${i}`]} measure: ${
                meal[`strMeasure${i}`]
              }</li>
                  `;
            }
          }
          tabellaRicette.innerHTML += `
                <tr>
                  <td style="width: 20%;">${meal.strMeal}</td>
                  <td style="width: 30%;"><img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="max-width: 100%; height: auto;"></td>
                  <td style="width: 30%;">${ingredientiHtml}</td>
                  <td style="width: 20%;">
                    <div style="max-height: 300px; overflow-y: auto;">
                      ${meal.strInstructions}
                    </div>
                  </td>
                  <td style="width: 10%;"><button onclick="aggiungiAlRicettario('${meal.idMeal}')">Aggiungi al ricettario</button></td>
                </tr>`;
        });
      } else {
        tabellaRicette.innerHTML = `<tr><td colspan="5">Nessuna ricetta trovata</td></tr>`;
      }
    })
    .catch((error) => {
      console.error("Errore durante il recupero dei dati:", error);
    });
}
//prende in ingresso l'id meal per caricare la pagina dove verrà eseguita la recensione,
//controllando che non sia già stata inserita
function aggiungiAlRicettario(idMeal) {
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];

  // Trova l'utente nella listaUtenti
  var utente = listaUtenti.find((u) => u.email === utenteLoggato.email);

  // Verifica se la ricetta è già presente nel ricettario dell'utente
  var ricettaEsistente = utente.ricettario.some(
    (ricetta) => ricetta.id === idMeal
  );

  if (ricettaEsistente) {
    alert("Questa ricetta è già presente nel tuo ricettario.");
    return;
  }

  // Recupera i dettagli della ricetta usando l'idMeal
  const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.meals && data.meals.length > 0) {
        const meal = data.meals[0];

        // Crea un oggetto ricetta con le informazioni necessarie
        var ricetta = {
          id: meal.idMeal,
          nome: meal.strMeal,
          immagine: meal.strMealThumb,
        };

        // Aggiungi la ricetta al ricettario dell'utente
        utente.ricettario.push(ricetta);
        // Aggiorna listaUtenti nel localStorage
        localStorage.setItem("listaUtenti", JSON.stringify(listaUtenti));

        // Messaggio di conferma per l'utente
        alert(`Ricetta ${ricetta.nome} aggiunta al tuo ricettario!`);
      } else {
        console.error("Ricetta non trovata");
      }
    })
    .catch((error) => {
      console.error(
        "Errore durante il recupero dei dettagli della ricetta:",
        error
      );
    });
}
