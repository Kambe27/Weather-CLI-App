// weatherAnalysis.js

// Displays records
function displayAll(weatherRecords) {
    weatherRecords.forEach((record, index) => {
        const minTemp = record.MinTemp;
        const maxTemp = record.MaxTemp;
        const rainfall = record.Rainfall;
        const windGustSpeed = parseInt(record.WindGustSpeed);
        console.log(`Day ${index + 1} → MinTemp: ${minTemp}°C, MaxTemp: ${maxTemp}°C, Rainfall: ${rainfall}mm, Wind Gust: ${windGustSpeed} km/h`);
    });
}

// Filters days with MaxTemp > 35 OR WindGustSpeed > 40
function filterExtreme(weatherRecords) {
    return weatherRecords.filter(record => {
        return record.MaxTemp > 35 || parseInt(record.WindGustSpeed) > 40;
    });
}

// Counts RainToday == 'Yes'
function countRainToday(weatherRecords) {
    return weatherRecords.filter(record => record.RainToday === 'Yes').length;
}

module.exports = {
    displayAll,
    filterExtreme,
    countRainToday
};
