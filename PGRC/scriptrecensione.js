document.addEventListener("DOMContentLoaded", function () {
  var dettagliRicetta = JSON.parse(sessionStorage.getItem("dettagliRicetta"));

  if (!dettagliRicetta) {
    console.log("Nessun dettaglio della ricetta disponibile.");
    return;
  }

  var dettagliDiv = document.getElementById("dettagliRicetta");
  var html = `
    <h2>${dettagliRicetta.nome}</h2>
    <img src="${dettagliRicetta.immagine}" alt="${dettagliRicetta.nome}" style="max-width: 300px;">
  `;

  dettagliDiv.innerHTML = html;
});
//funzione per evitare lo scatenarsi degli eventi
function faiRecensione(event) {
  event.preventDefault();

  //Passo gli id del form
  var data = document.getElementById("dataRecensione").value;
  var difficolta = document.getElementById("difficoltaRecensione").value;
  var gusto = document.getElementById("gustoRecensione").value;

  //prendo i dettagli salvati in precedenza dal session
  var dettagliRicetta = JSON.parse(sessionStorage.getItem("dettagliRicetta"));
  //piccolo alert
  if (!dettagliRicetta) {
    console.log("Nessun dettaglio della ricetta disponibile.");
    return;
  }

  // Ottiengo i dettagli dell'utente loggato per inserire l'email nell'oggetto recensione,
  //in modo da poter risalire e univocare la recensione
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  var emailUtente = utenteLoggato ? utenteLoggato.email : "Utente sconosciuto";
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};

  // evito di creare una rray di recensione e esiste gia
  recensioni[dettagliRicetta.nome] = recensioni[dettagliRicetta.nome] || [];

  // Crea un nuovo oggetto recensione con i parametri specificati
  var nuovaRecensione = {
    data: data,
    difficolta: difficolta,
    gusto: gusto,
    email: emailUtente,
  };

  // Aggiungi la nuova recensione all'array delle recensioni per questa ricetta
  recensioni[dettagliRicetta.nome].push(nuovaRecensione);

  // Salva l'oggetto recensioni aggiornato nel localStorage
  localStorage.setItem("recensioni", JSON.stringify(recensioni));
  //piccolo alert
  alert(`Recensione aggiunta per la ricetta: ${dettagliRicetta.nome}`);

  document.getElementById("formRecensione").reset();
}
//ho dovuto aggiungere questa funzione altrimenti le recensioni dell'utente venivano eliminate una volta cambiata email
function aggiornaRecensioniEmailVecchiaConNuova(utenteVecchio, utenteNuovo) {
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};
  //caric
  for (var ricetta in recensioni) {
    recensioni[ricetta] = recensioni[ricetta].map(function (recensione) {
      if (recensione.email === utenteVecchio.email) {
        recensione.email = utenteNuovo.email;
      }
      return recensione;
    });
  }

  localStorage.setItem("recensioni", JSON.stringify(recensioni));
}
