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

function vediRecensioni() {
  // Ottieni l'utente loggato dal sessionStorage
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  if (!utenteLoggato) {
    console.log("Utente non loggato.");
    return;
  }
  //prendo i dati salvati.
  var emailUtente = utenteLoggato.email;
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};

  var corpoTabella = document.getElementById("corpoTabella");

  // Svuota il corpo della tabella
  corpoTabella.innerHTML = "";

  // verifico se l'utente ha già delle recensione, se è cosi le itero, object keys mi restituisce
  //le chiavi
  if (recensioni && Object.keys(recensioni).length > 0) {
    // Itera tutte le ricette nel localStorage
    for (var ricetta in recensioni) {
      //per verificare se recensioni ha una variabile di nome ricetta
      if (recensioni.hasOwnProperty(ricetta)) {
        // Ottieni tutte le recensioni per il nome ricetta
        var recensioniRicetta = recensioni[ricetta];

        //filtro le recensioni dell'utente univoco con la mail per avere le sue recensioni
        //e salvarle in recdnsioniUtente
        var recensioniUtente = recensioniRicetta.filter(function (recensione) {
          return recensione.email === emailUtente;
        });

        // Se vi sono recensioni, popolo la mia tabella
        if (recensioniUtente.length > 0) {
          recensioniUtente.forEach(function (recensione) {
            var riga = document.createElement("tr");
            riga.innerHTML = `
                            <td>${ricetta}</td>
                            <td>${recensione.data}</td>
                           <td class="text-center">${recensione.difficolta}</td>
        <td class="text-center">${recensione.gusto}</td>
          <td class="text-center">
                <button onclick="eliminaRecensione('${ricetta}', '${recensione.data}')">Elimina</button>
              </td>
                        `;
            corpoTabella.appendChild(riga);
          });
        }
      }
    }
  } else {
    // Se non ci sono recensioni nel localStorage
    var riga = document.createElement("tr");
    riga.innerHTML = `<td colspan="4">Nessuna recensione trovata.</td>`;
    corpoTabella.appendChild(riga);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  vediRecensioni();
});

function eliminaRecensione(ricetta, data) {
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};
  if (recensioni[ricetta]) {
    recensioni[ricetta] = recensioni[ricetta].filter(function (recensione) {
      return recensione.data !== data;
    });

    if (recensioni[ricetta].length === 0) {
      //cancello le recensioni cliccate tramite il puslante
      delete recensioni[ricetta];
      alert("Recensione eliminata con successo!!");
    }
    //aggiorno subito la tabella
    localStorage.setItem("recensioni", JSON.stringify(recensioni));
    vediRecensioni();
  }
}
