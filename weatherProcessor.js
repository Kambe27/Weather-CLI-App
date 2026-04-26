function addDailyRange(weatherRecords) {
    return weatherRecords.map(record => {
        return {
            ...record,
            DailyRange: parseFloat((record.MaxTemp - record.MinTemp).toFixed(2))
        };
    });
}

// Sort by MaxTemp, Rainfall, Humidity3pm (all descending)
function sortWeatherData(weatherRecords) {
    return [...weatherRecords].sort((a, b) => {
        if (b.MaxTemp !== a.MaxTemp) {
            return b.MaxTemp - a.MaxTemp;
        } else if (b.Rainfall !== a.Rainfall) {
            return b.Rainfall - a.Rainfall;
        } else {
            return parseInt(b.Humidity3pm) - parseInt(a.Humidity3pm);
        }
    });
}

module.exports = {
    addDailyRange,
    sortWeatherData
};
