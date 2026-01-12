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

//chiamo la funzione per caricare il ricettario
caricaRicettario();

function caricaRicettario() {
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];

  var utente = listaUtenti.find((u) => u.email === utenteLoggato.email);

  if (!utente || !utente.ricettario || utente.ricettario.length === 0) {
    document.getElementById("tabellaRicettarioPersonale").innerHTML =
      "<tr><td colspan='3'>Nessuna ricetta nel ricettario</td></tr>";
    return;
  }

  const tabellaRicettarioPersonale = document.getElementById(
    "tabellaRicettarioPersonale"
  );
  tabellaRicettarioPersonale.innerHTML = "";
  //costruisco la mia tabella per mostrare le ricette in colonna di 3
  var righe = "";
  var ricette = utente.ricettario;
  //ogni 3 colonne vado a capo
  for (var i = 0; i < ricette.length; i += 3) {
    //vado a capo
    righe += "<tr>";

    for (var j = i; j < i + 3; j++) {
      if (j < ricette.length) {
        var ricetta = ricette[j];

        var rigaTabella = `
                <td>
                    <div>${ricetta.nome}</div>
                    <img src="${ricetta.immagine}" alt="${ricetta.nome}" style="max-width: 250px; max-height: 250px;">
                    <button onclick="salvaDettagliRicetta('${ricetta.id}', '${ricetta.nome}', '${ricetta.immagine}')">Fai una recensione!</button>
                    <button id="rimuoviricetta" onclick="rimuoviRicetta('${ricetta.nome}')">Rimuovi ricetta</button>
                  </div>
                </td>
              `;

        righe += rigaTabella;
      } else {
        righe += "<td></td>";
      }
    }
    righe += "</tr>";
  }
  tabellaRicettarioPersonale.innerHTML = righe;
}

//salvo i dettagli della ricetta che viene cliccata nel session per mostrarle successivamente
//in modo da non riutilizzare la fetch
function salvaDettagliRicetta(id, nome, immagine) {
  var dettagliRicetta = {
    id: id,
    nome: nome,
    immagine: immagine,
  };

  sessionStorage.setItem("dettagliRicetta", JSON.stringify(dettagliRicetta));
  window.location.href = "recensione.html";
}
document.addEventListener("DOMContentLoaded", function () {
  var dettagliRicetta = JSON.parse(sessionStorage.getItem("dettagliRicetta"));

  if (!dettagliRicetta) {
    console.log("Nessun dettaglio della ricetta disponibile.");
    return;
  }
});

function rimuoviRicetta(nomeRicetta) {
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];

  // Trova l'utente nella listaUtenti
  var utenteIndex = listaUtenti.findIndex(
    (u) => u.email === utenteLoggato.email
  );

  if (utenteIndex !== -1) {
    var utente = listaUtenti[utenteIndex];
    var nuovoRicettario = utente.ricettario.filter(
      (ricetta) => ricetta.nome !== nomeRicetta
    );
    utente.ricettario = nuovoRicettario;
    listaUtenti[utenteIndex] = utente;

    // Aggiorna localStorage con il nuovo ricettario
    localStorage.setItem("listaUtenti", JSON.stringify(listaUtenti));

    // Ricarica il ricettario nell'interfaccia
    caricaRicettario();
  }
}
