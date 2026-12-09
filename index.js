
var weather = prompt(
    "Which weather do you want to search?\n\n" +
    "1. Summer\n" +
    "2. Rainy\n" +
    "3. Cloudy\n" +
    "4. Winter\n" +
    "5. Snowy\n" +
    "6. Stormy\n" +
    "7. Windy\n" +
    "8. Foggy\n" +
    "9. Sunny\n" +
    "10. Thunderstorm\n" +
    "11. Spring\n" +
    "12. Autumn\n\n" +
    "Enter Weather Name:"
);

if (weather == "summer") {

    document.write(`
    <section class="weather summer">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop" alt="summer">
            <h1>Summer Weather</h1>
            <p>Enjoy the bright sunshine!</p>
        </div>
    </section>
    `);

}

else if (weather == "rainy") {

    document.write(`
    <section class="weather rainy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=600&h=400&fit=crop" alt="rainy">
            <h1>Rainy Weather</h1>
            <p>Don't forget your umbrella!</p>
        </div>
    </section>
    `);

}

else if (weather == "cloudy") {

    document.write(`
    <section class="weather cloudy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&h=400&fit=crop" alt="cloudy">
            <h1>Cloudy Weather</h1>
            <p>Enjoy the cool cloudy sky!</p>
        </div>
    </section>
    `);

}

else if (weather == "winter") {

    document.write(`
    <section class="weather winter">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=600&h=400&fit=crop" alt="winter">
            <h1>Winter Weather</h1>
            <p>Stay warm and enjoy winter!</p>
        </div>
    </section>
    `);

}

else if (weather == "snowy") {

    document.write(`
    <section class="weather snowy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1478265409131-1f65c88f965c?w=600&h=400&fit=crop" alt="snowy">
            <h1>Snowy Weather</h1>
            <p>Enjoy the beautiful snowfall!</p>
        </div>
    </section>
    `);

}

else if (weather == "stormy") {

    document.write(`
    <section class="weather stormy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=600&h=400&fit=crop" alt="stormy">
            <h1>Stormy Weather</h1>
            <p>Stay safe during the storm!</p>
        </div>
    </section>
    `);

}

else if (weather == "windy") {

    document.write(`
    <section class="weather windy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1505672678657-cc7037095e60?w=600&h=400&fit=crop" alt="windy">
            <h1>Windy Weather</h1>
            <p>Enjoy the fresh breeze!</p>
        </div>
    </section>
    `);

}

else if (weather == "foggy") {

    document.write(`
    <section class="weather foggy">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?w=600&h=400&fit=crop" alt="foggy">
            <h1>Foggy Weather</h1>
            <p>Enjoy the peaceful foggy morning!</p>
        </div>
    </section>
    `);

}

else if (weather == "sunny") {

    document.write(`
    <section class="weather sunny">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600&h=400&fit=crop" alt="sunny">
            <h1>Sunny Weather</h1>
            <p>Have a wonderful sunny day!</p>
        </div>
    </section>
    `);

}

else if (weather == "thunderstorm") {

    document.write(`
    <section class="weather thunderstorm">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1500673922987-e212871fec22?w=600&h=400&fit=crop" alt="thunderstorm">
            <h1>Thunderstorm</h1>
            <p>Stay indoors and stay safe!</p>
        </div>
    </section>
    `);

}

else if (weather == "spring") {

    document.write(`
    <section class="weather spring">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=400&fit=crop" alt="spring">
            <h1>Spring Weather</h1>
            <p>Enjoy the beautiful flowers!</p>
        </div>
    </section>
    `);

}

else if (weather == "autumn") {

    document.write(`
    <section class="weather autumn">
        <div class="card">
            <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600&h=400&fit=crop" alt="autumn">
            <h1>Autumn Weather</h1>
            <p>Enjoy the golden autumn leaves!</p>
        </div>
    </section>
    `);

}

else {

    document.write(`
        <h1>Invalid Weather!</h1>
        <p>Please enter a correct weather name.</p>
    `);

}
