const fs = require('fs');
const readline = require('readline');
const { displayAll, filterExtreme, countRainToday } = require('./weatherAnalysis');
const { addDailyRange, sortWeatherData } = require('./weatherProcessor');
const {
    filterHotAndDryDays,
    filterByDirection
} = require('./functionalWeatherOps');

// Load weather data
const raw = fs.readFileSync('weather.json', 'utf8');
const lines = raw.split('\n').map(line => line.trim()).filter(line => line !== '');
const weatherRecords = lines.map(line => JSON.parse(line));

// CLI setup
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Show menu
function showMenu() {
    console.log('\n=== Weather Analysis CLI ===');
    console.log('1. Display all weather records');
    console.log('2. Search days with MaxTemp > 35°C OR WindGustSpeed > 40 km/h');
    console.log('3. Count how many days it rained today (RainToday == "Yes")');
    console.log('4. Add DailyRange = MaxTemp - MinTemp to all records');
    console.log('5. Sort data by MaxTemp, Rainfall, and Humidity3pm (descending)');
    console.log('6. Detect hot-and-dry days (MaxTemp > 35 & Humidity3pm < 30)');
    console.log('7. Filter records by Wind Direction (9am or 3pm)');
    console.log('0. Exit');

    rl.question('\nChoose an option: ', (answer) => {
        handleOption(answer.trim());
    });
}

// Handle logic for each menu option
function handleOption(option) {
    switch (option) {
        case '1':
            console.log('\n=== Displaying All Weather Records ===');
            displayAll(weatherRecords);
            showMenu();
            break;

        case '2':
            console.log('\n=== Days with MaxTemp > 35°C OR WindGustSpeed > 40 km/h ===');
            const extremeDays = filterExtreme(weatherRecords);
            weatherRecords.forEach((record, index) => {
                if (record.MaxTemp > 35 || parseInt(record.WindGustSpeed) > 40) {
                    console.log(`Day ${index + 1} -> MaxTemp: ${record.MaxTemp}°C, Wind Gust: ${record.WindGustSpeed} km/h`);
                }
            });

            showMenu();
            break;

        case '3':
            let count = 0;
            console.log('\n Days it rained today:');
            weatherRecords.forEach((record, index) => {
                if (record.RainToday === 'Yes') {
                    console.log(`Day ${index + 1} -> RainToday: Yes`);
                    count++;
                }
            });
            console.log(`\n Total number of days it rained today: ${count}`);

            showMenu();
            break;

        case '4':
            console.log('\n=== Records with DailyRange ===');
            const enriched = addDailyRange(weatherRecords);
            enriched.forEach((record, index) => {
                console.log(`Day ${index + 1} -> MaxTemp: ${record.MaxTemp}°C, MinTemp: ${record.MinTemp}°C, DailyRange: ${record.DailyRange}°C`);
            });
            showMenu();
            break;

        case '5':
            console.log('\n=== Sorted Weather Data (Descending by MaxTemp, Rainfall, Humidity3pm) ===');
            const sorted = sortWeatherData(weatherRecords);
            sorted.forEach((record, index) => {
                console.log(`Day ${index + 1} -> MaxTemp: ${record.MaxTemp}°C, Rainfall: ${record.Rainfall}mm, Humidity3pm: ${record.Humidity3pm}%`);
            });
            showMenu();
            break;

        case '6':
            console.log('\n=== Hot and Dry Days (MaxTemp > 35 & Humidity3pm < 30) ===');
            weatherRecords.forEach((record, index) => {
                if (record.MaxTemp > 35 && parseInt(record.Humidity3pm) < 30) {
                    console.log(`Day ${index + 1} -> MaxTemp: ${record.MaxTemp}°C, Humidity3pm: ${record.Humidity3pm}%`);
                }
            });
            showMenu();
            break;

        case '7':
            console.log('\n=== Filter Records by Wind Direction ===');
            console.log('1. Filter by WindDir9am');
            console.log('2. Filter by WindDir3pm');
            rl.question('\nChoose 1 or 2: ', (choice) => {
                switch (choice.trim()) {
                    case '1':
                        rl.question('\nEnter wind direction to filter by (N, NNE, NE, ENE, E, ESE, SE, SSE, S, SSW, SW, WSW, W, WNW, NW, NNW): ', (dirInput) => {
                            const direction = dirInput.trim().toUpperCase();
                            console.log(`\n=== Records where WindDir9am == ${direction} ===`);
                            let count = 0;

                            weatherRecords.forEach((record, i) => {
                                if (record.WindDir9am?.toUpperCase() === direction) {
                                    console.log(`Day ${i + 1} -> WindDir9am: ${record.WindDir9am}, MaxTemp: ${record.MaxTemp}°C`);
                                    count++;
                                }
                            });

                            if (count === 0) {
                                console.log(`No records found with WindDir9am == ${direction}`);
                            } else {
                                console.log(`\n Total days with WindDir9am == ${direction}: ${count}`);
                            }

                            showMenu();
                        });
                        break;

                    case '2':
                        rl.question('\nEnter wind direction to filter by (N, NNE, NE, ENE, E, ESE, SE, SSE, S, SSW, SW, WSW, W, WNW, NW, NNW): ', (dirInput) => {
                            const direction = dirInput.trim().toUpperCase();
                            console.log(`\n=== Records where WindDir3pm == ${direction} ===`);
                            let count = 0;

                            weatherRecords.forEach((record, i) => {
                                if (record.WindDir3pm?.toUpperCase() === direction) {
                                    console.log(`Day ${i + 1} -> WindDir3pm: ${record.WindDir3pm}, MaxTemp: ${record.MaxTemp}°C`);
                                    count++;
                                }
                            });

                            if (count === 0) {
                                console.log(`No records found with WindDir3pm == ${direction}`);
                            } else {
                                console.log(`\n Total days with WindDir3pm == ${direction}: ${count}`);
                            }

                            showMenu();
                        });
                        break;

                    default:
                        console.log('Invalid selection. Returning to main menu.');
                        showMenu();
                }
            });
            break;


        case '0':
            console.log('Goodbye!');
            rl.close();
            break;

        default:
            console.log('Invalid option.');
            showMenu();
    }
}

// Start the CLI
showMenu();
