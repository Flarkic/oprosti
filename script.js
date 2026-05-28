function dugmeUzivaj() {
  let dugme = document.querySelector(".uzivaj");
  let naslov = document.querySelector(".naslov");
  
  dugme.classList.add("nestani");
  naslov.classList.add("nestani");
  
  setTimeout(() => {
    dugme.classList.add("hidden");
    naslov.classList.add("hidden");
  }, 500);
}

function openEnvelope() {
  let koverta = document.querySelector(".koverta");
  koverta.classList.add("otvaranje");

  setTimeout(() => {
    koverta.classList.add("hidden");
    document.querySelector("div.kontejner").classList.remove("hidden");
  }, 500);
}

function bezi() {
    let dugme = document.getElementById("ljuta");

    // Instant teleportacija bez klizanja
    dugme.style.transition = "none";

    /* Generišemo nasumičan procenat za pomeranje levo/desno i gore/dole.
       Koristimo opseg od -100% do 100% (ili blizu) tako da dugme 
       odleti na bilo koji kraj kontejnera, ali uvek ostane unutra. */
    let randomX = Math.floor(Math.random() * 140) - 70; // Između -70% i +70% širine
    let randomY = Math.floor(Math.random() * 180) - 90; // Između -90% i +90% visine

    // Pomeramo dugme preko translate-a (bezbedno za sve telefone)
    dugme.style.transform = `translate(${randomX}%, ${randomY}%)`;
}

function oprosteno() {
    // 1. Prvo joj odmah prikazujemo prelepu poruku na ekranu
    Swal.fire({
        title: 'Jeeee! Hvala ti! ❤️',
        text: 'Znao sam da imaš veliko srce. 🥰',
        icon: 'success',
        confirmButtonText: 'Uživaj u danu!',
        confirmButtonColor: '#ff4d6d',
        background: '#fff0f3',
        backdrop: `rgba(255,182,193,0.4)`,
        imageUrl: 'Slike/srecan.gif', 
        imageWidth: 140,
        imageHeight: 140,
        imageAlt: 'Srećan GIF'
    });

    // 2. Uzimamo formu i upisujemo tajni odgovor
    let forma = document.getElementById("mail-forma");
    document.getElementById("mail-odgovor").value = "Oprostila ti je! ❤️";

    // 3. TAJNA OPERACIJA: Šaljemo podatke na Formspree preko mreže ("fetch")
    fetch(forma.action, {
        method: forma.method,
        body: new FormData(forma),
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        // Ovde ne radimo ništa na ekranu, sve je uspešno prošlo u pozadini!
        console.log("Mejl je uspešno poslat!");
    })
    .catch(error => {
        console.log("DOslo je do greske");
    });
}