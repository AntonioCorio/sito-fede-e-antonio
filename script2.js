function confermaAcquisto(nomeMacchina) {
    const conferma = confirm("Vuoi davvero procedere all'acquisto della " + nomeMacchina + "?");
    
    if (conferma) {
        alert("Ottima scelta! Verrai reindirizzato alla pagina di pagamento.");
        window.location.href = "compra.html";
    } else {
        alert("Nessun problema, continua a guardare i nostri modelli.");
    }
}