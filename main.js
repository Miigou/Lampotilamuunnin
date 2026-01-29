

function muunnaLampotila() {
    const dropdown = document.getElementById("myDropdown");
    const syoteKentta = document.getElementById("lampotilaSyote");
    const tulosElementti = document.getElementById("tulos");
    
    const valinta = dropdown.value;
    const lampotila = parseFloat(syoteKentta.value);
    const desimaalit = getValitutDesimaalit();


    if (isNaN(lampotila)){
        tulosElementti.innerHTML = "Syötä kelvollinen numero";
        return;
        
    }

    if (valinta === "ctf" && lampotila < -273.15) {
        tulosElementti.innerHTML = "Lämpötila on pienempi kuin absoluuttinen nollapiste";
        return;
    }
    
    if (valinta === "ftc" && lampotila < -459.67) {
        tulosElementti.innerHTML = "Lämpötila on pienempi kuin absoluuttinen nollapiste";
        return;
    }

    let muunnettu;
    if (valinta === "ctf") {
        muunnettu = celcToFahr(lampotila);
        const muunnettuFormatted = muunnettu.toFixed(desimaalit);
        const lampotilaFormatted = lampotila.toFixed(desimaalit);
        tulosElementti.innerHTML = `${lampotilaFormatted}°C = ${muunnettuFormatted}°F`;
        
    } else if (valinta === "ftc") {
        muunnettu = fahrToCelc(lampotila);
        const muunnettuFormatted = muunnettu.toFixed(desimaalit);
        const lampotilaFormatted = lampotila.toFixed(desimaalit);
        tulosElementti.innerHTML = `${lampotilaFormatted}°F = ${muunnettuFormatted}°C`;
    }
}

function getValitutDesimaalit() {
    if (document.getElementById("desimaali1").checked) return 1;
    if (document.getElementById("desimaali2").checked) return 2;
    if (document.getElementById("desimaali3").checked) return 3;
    return 0;
}


function celcToFahr( celsius ) {
    return ((celsius * 9.0 / 5.0) + 32.0);
}

function fahrToCelc(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}



