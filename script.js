let season = prompt( "Choose Your Season!\n\n1. Winter ❄️\n2. Summer ☀️\n3. Spring 🌸\n4. Autumn 🍂");

let result = document.getElementById("season-result");

if (season === null) {
    result.innerHTML = "<h2>You cancelled the selection!</h2>";
}
else {
    season = season.trim().toLowerCase();

    //////////////////winter section//////////////

    if (season === "winter") {
        result.innerHTML = `
            <div class="season-card">
                <img src="https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800" alt="Winter">
                <h2>Winter Season ❄️</h2>
                <p>Winter is a cold and beautiful season.</p>
            </div>
        `;
    }


    //////////////////summer section//////////////


    else if (season === "summer") {
        result.innerHTML = `
            <div class="season-card">
                <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800" alt="Summer">
                <h2>Summer Season ☀️</h2>
                <p>Summer is a warm and sunny season.</p>
            </div>
        `;
    }


    //////////////////spring section//////////////

    else if (season === "spring") {
        result.innerHTML = `
            <div class="season-card">
                <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800" alt="Spring">
                <h2>Spring Season 🌸</h2>
                <p>Spring brings beautiful flowers and fresh colors.</p>
            </div>
        `;
    }


    //////////////////autumn section//////////////

    else if (season === "autumn") {
        result.innerHTML = `
            <div class="season-card">
                <img src="https://images.unsplash.com/photo-1507371341162-763b5e419408?w=800" alt="Autumn">
                <h2>Autumn Season 🍂</h2>
                <p>Autumn is known for beautiful falling leaves.</p>
            </div>
        `;
    }

    else {
        result.innerHTML = "<h2>Invalid Season! Please try again.</h2>";
    }
}

