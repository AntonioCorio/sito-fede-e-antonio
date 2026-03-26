document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impedisce il ricaricamento della pagina

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.querySelector('.login-btn');

    // Feedback visivo
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Attendere...';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    // Simulazione di una chiamata al server
    setTimeout(() => {
        if (email === "minissale@ilmigliore" && password === "l'artigliere pure") {
            alert("Accesso riuscito!");
        } else {
            alert("Credenziali errate. Riprova.");
            btn.innerHTML = 'Accedi';
            btn.style.opacity = '1';
            btn.disabled = false;
        }
    }, 1500);
});