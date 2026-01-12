function cercaRicetta() {
  const query = document.getElementById("cercaInput").value;
  //questo pezzo di codice mi aiuta a pulire la tabella quando cancello le lettere inserite
  //altrimenti vedrei i risultati che ho cercato dopo la cancellazione dell'input
  if (query.trim() === "") {
    const tabellaRicette = document.getElementById("tabellaRicette");
    tabellaRicette.innerHTML = "";
    return;
  }

  //costruisco il mio url per prepararmi alla fase si prelievo delle informazioni
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

  //utilizzo la fetch per ricevere una promise, in modo da parsare i dati in json e poterli visualizzare
  //nella console.
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      //creo la mia tabella dinamica che mostra i dati ricevuti
      const tabellaRicette = document.getElementById("tabellaRicette");
      if (data.meals) {
        //utilizzo innerHTML per facilitare la creazione dinamica della tabella
        tabellaRicette.innerHTML = "";
        //esegui ciclo su tutti gli elementi meals
        data.meals.forEach((meal) => {
          //creo una variabile per contenere tutti gli ingredienti, che sono sempre un massimo di 20 e posso ciclarli.
          //Siccome anche i dosaggi sono nella stesssa posizione di indice degli ingredienti, posso metterli tutti insieme
          //per mostrarli in modo corretto.
          var ingredientiHtml = "";
          for (let i = 1; i <= 20; i++) {
            //questo if mi serve a vedere se ho effettivamente un valore
            if (meal[`strIngredient${i}`]) {
              ingredientiHtml += `
                  <li>${meal[`strIngredient${i}`]} measure: ${
                meal[`strMeasure${i}`]
              }</li>
                `;
            }
          }
          //a questo punto compongo la mia tabella dedicando spazio opportuno ad ogni dato
          //dato che le instruzioni sono un testo bello lungo, inserisco una massima altezza in cui posso scrollare il contenuto
          tabellaRicette.innerHTML += `
              <tr>
                <td style="width: 10%;">${meal.strMeal}</td>
                <td style="width: 30%;"><img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="max-width: 100%; height: auto;"></td>
                <td style="width: 25%;">${ingredientiHtml}</td>
                <td style="width: 35%;">
                  <div style="max-height: 300px; overflow-y: auto;">
                    ${meal.strInstructions}
                  </div>
                </td>
      <td><button onclick="visualizzaRecensioni('${meal.idMeal}', '${meal.strMeal}')">Vedi Recensioni</button></td>
</td>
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
//questa funzione mi serve per visualizzar le recensioni, passandole al session storage per essere caricate
//successivamente nella pagina vedirecensioni
function visualizzaRecensioni(idRicetta, nomeRicetta) {
  sessionStorage.setItem("idRicetta", idRicetta);
  sessionStorage.setItem("nomeRicetta", nomeRicetta);
  window.location.href = "vedirecensioni.html";
}
