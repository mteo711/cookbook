document.addEventListener("DOMContentLoaded", function () {
  var recensioniContainer = document.getElementById("recensioniContainer");

  // Ottieni l'ID e il nome della ricetta dal sessionStorage e localStorage
  var idRicetta = sessionStorage.getItem("idRicetta");
  var nomeRicetta = sessionStorage.getItem("nomeRicetta");

  if (!idRicetta || !nomeRicetta) {
    alert("Nessuna ricetta specificata.");
    return;
  }

  // Ottieni tutte le recensioni dal localStorage
  var recensioni = JSON.parse(localStorage.getItem("recensioni")) || {};
  var recensioniRicetta = recensioni[nomeRicetta];

  if (!recensioniRicetta || recensioniRicetta.length === 0) {
    recensioniContainer.innerHTML = `<p>Nessuna recensione disponibile per la ricetta: ${nomeRicetta}.</p>`;
    return;
  }
  nome.textContent = `${nomeRicetta}`;
  recensioniRicetta.forEach(function (recensione, index) {
    var riga = document.createElement("tr");
    riga.innerHTML = `
                    <td>${index + 1}</td>
                    <td class="text-center">${recensione.data}</td>
                    <td class="text-center">${recensione.difficolta}</td>
                    <td class="text-center">${recensione.gusto}</td>
                  `;
    corpoTabella.appendChild(riga);
  });
});
