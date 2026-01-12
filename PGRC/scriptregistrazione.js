//questo metodo permette alla funzione di essere eseguita senza
//attendere il caricamento di elementi di stile, ma solo del documento html..
document.addEventListener("DOMContentLoaded", function () {
  // Mando i dati al form di registrazione
  document
    .getElementById("formregistrazione")
    //utilizzo questo metodo per evitare che appena l'utente entri nella pagina di registrazione
    //si scatenino tutti gli eventi, il primo in questo caso sarebbe l'alert "inserisci il tuo nome"
    ?.addEventListener("submit", function (event) {
      event.preventDefault();
      //prendo i dati inseriti dall'utente
      //in questi casi utilizzo la funzione trim per evitare che l'utente abbia commesso l'errore di inserire spazi
      var nome = document.getElementById("camponome").value.trim();
      var cognome = document.getElementById("campocognome").value.trim();
      var email = document.getElementById("campoemail").value.trim();
      var password = document.getElementById("campopassword").value;
      var confermaPassword = document.getElementById(
        "camporipetipassword"
      ).value;

      // Controlli vari sui dati
      if (nome === "") {
        alert("Inserisci il tuo nome.");
        return;
      }
      if (cognome === "") {
        alert("Inserisci il tuo cognome.");
        return;
      }
      var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      if (!emailPattern.test(email)) {
        alert("Inserisci un indirizzo email valido.");
        return;
      }
      if (password.length < 8) {
        alert("La password deve contenere almeno 8 caratteri.");
        return;
      }
      if (password !== confermaPassword) {
        alert("Le password non corrispondono.");
        return;
      }

      //verifico se esiste già un email uguale, caricando gli utenti dal localstorage
      //ed effettuando il confronto
      var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];
      var utenteEsistente = listaUtenti.find(function (utente) {
        return utente.email === email;
      });

      if (utenteEsistente) {
        alert("Esiste già un utente registrato con questa email.");
        return;
      }
      //fine controlli, posso creare l'oggetto utente con i dati inseriti
      //e con l'aggiunta dell'array ricettario

      var nuovoUtente = {
        nome: nome,
        cognome: cognome,
        email: email,
        password: password,
        ricettario: [],
      };

      //ora che ho tutti i dati aggiungo finalmente il mio utente nel localstorage,
      //inviando un alert di conferma.
      listaUtenti.push(nuovoUtente);
      localStorage.setItem("listaUtenti", JSON.stringify(listaUtenti));
      alert("Registrazione avvenuta con successo!");

      //pulisco i campi e invio l'utente alla pagina di login
      document.getElementById("formregistrazione").reset();
      window.location.href = "login.html";
    });
});
