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

function logout() {
  sessionStorage.removeItem("utenteLoggato");
  alert("Logout effettuato con successo!");
  window.location.href = "login.html"; // Redirige alla pagina di login
}

function aggiornaRecensioniEmailVecchiaConNuova(utenteVecchio, utenteNuovo) {
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};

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

document.addEventListener("DOMContentLoaded", function () {
  // Codice esistente per registrazione e login...

  // Modifica dati utente
  document
    .getElementById("formModifica")
    ?.addEventListener("submit", function (event) {
      event.preventDefault();

      var nuovaEmail = document.getElementById("nuovaEmail").value.trim();
      var nuovaPassword = document.getElementById("nuovaPassword").value;
      var confermaNuovaPassword = document.getElementById(
        "confermaNuovaPassword"
      ).value;

      if (nuovaPassword !== confermaNuovaPassword) {
        alert("Le password non corrispondono.");
        return;
      }

      var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));

      var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];
      var utenteEsistente = listaUtenti.find(function (utente) {
        return (
          utente.email === nuovaEmail && utente.email !== utenteLoggato.email
        );
      });

      if (utenteEsistente) {
        alert("Esiste già un utente registrato con questa email.");
        return;
      }

      var utenteVecchio = { ...utenteLoggato }; // Salva i dettagli dell'utente vecchio

      listaUtenti = listaUtenti.map(function (utente) {
        if (utente.email === utenteLoggato.email) {
          utente.email = nuovaEmail;
          utente.password = nuovaPassword;
        }
        return utente;
      });

      localStorage.setItem("listaUtenti", JSON.stringify(listaUtenti));

      utenteLoggato.email = nuovaEmail;
      utenteLoggato.password = nuovaPassword;
      sessionStorage.setItem("utenteLoggato", JSON.stringify(utenteLoggato));

      // Aggiorna le recensioni con la nuova email
      aggiornaRecensioniEmailVecchiaConNuova(utenteVecchio, utenteLoggato);

      alert("Dati modificati con successo!");
      document.getElementById("formModifica").reset();
    });

  // Elimina account
  document
    .getElementById("eliminaAccount")
    ?.addEventListener("click", function () {
      var conferma = confirm("Vuoi davvero farlo?");
      if (conferma) {
        var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
        var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];

        listaUtenti = listaUtenti.filter(function (utente) {
          return utente.email !== utenteLoggato.email;
        });

        localStorage.setItem("listaUtenti", JSON.stringify(listaUtenti));
        sessionStorage.removeItem("utenteLoggato");

        alert("Account eliminato con successo!");
        window.location.href = "home.html"; // Redirigi alla pagina di registrazione o login
      }
    });
});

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

// funzione per evitare lo scatenarsi degli eventi
function faiRecensione(event) {
  event.preventDefault();

  // Passo gli id del form
  var data = document.getElementById("dataRecensione").value;
  var difficolta = document.getElementById("difficoltaRecensione").value;
  var gusto = document.getElementById("gustoRecensione").value;

  // prendo i dettagli salvati in precedenza dal session
  var dettagliRicetta = JSON.parse(sessionStorage.getItem("dettagliRicetta"));
  // piccolo alert
  if (!dettagliRicetta) {
    console.log("Nessun dettaglio della ricetta disponibile.");
    return;
  }

  // Ottieni i dettagli dell'utente loggato per inserire l'email nell'oggetto recensione,
  // in modo da poter risalire e univocare la recensione
  var utenteLoggato = JSON.parse(sessionStorage.getItem("utenteLoggato"));
  var emailUtente = utenteLoggato ? utenteLoggato.email : "Utente sconosciuto";

  // Ottieni l'oggetto delle recensioni dal localStorage, se presente
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};

  // Verifica se esiste già un array di recensioni per questa ricetta, altrimenti crea un nuovo array
  recensioni[dettagliRicetta.nome] = recensioni[dettagliRicetta.nome] || [];

  // Crea un nuovo oggetto recensione con i parametri specificati
  var nuovaRecensione = {
    data: data,
    difficolta: difficolta,
    gusto: gusto,
    email: emailUtente, // Aggiungi l'email dell'utente
  };

  // Aggiungi la nuova recensione all'array delle recensioni per questa ricetta
  recensioni[dettagliRicetta.nome].push(nuovaRecensione);

  // Salva l'oggetto recensioni aggiornato nel localStorage
  localStorage.setItem("recensioni", JSON.stringify(recensioni));

  // Messaggio di conferma
  alert(`Recensione aggiunta per la ricetta: ${dettagliRicetta.nome}`);

  // Reset del form
  document.getElementById("formRecensione").reset();
}
