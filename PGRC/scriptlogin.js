//questo metodo permette alla funzione di essere eseguita senza
//attendere il caricamento di elementi di stile, ma solo del documento html..
document.addEventListener("DOMContentLoaded", function () {
  // Login
  document
    .getElementById("formLogin")
    //utilizzo questo metodo per evitare che appena l'utente entri nella pagina di registrazione
    //si scatenino tutti gli eventi, il primo in questo caso sarebbe l'alert "email o password errati"
    ?.addEventListener("submit", function (event) {
      event.preventDefault();

      // prendo i dati inseriti dall'utente
      var email = document.getElementById("campoEmail").value.trim();
      var password = document.getElementById("campoPassword").value;

      //ora controllo se, caricando la lista utenti, vi è un utente con gli stessi dati,
      //e dato che l'email è univoca il confronto avverrà solo una volta, trovando l'utente
      var listaUtenti = JSON.parse(localStorage.getItem("listaUtenti")) || [];

      //
      var utenteTrovato = listaUtenti.find(function (utente) {
        return utente.email === email && utente.password === password;
      });

      if (utenteTrovato) {
        //in questo caso avvio la sessione dell'utente avvisandolo con un alert
        sessionStorage.setItem("utenteLoggato", JSON.stringify(utenteTrovato));
        alert("Login avvenuto con successo!");
        // porto l'utente alla pagina utente
        window.location.href = "utente.html";
        //se tutto ciò non avviene, lo avviso che probabilmente ha sbagliato ad inserire i dati
      } else {
        alert("Email o password errati. Riprova.");
      }
    });
});
