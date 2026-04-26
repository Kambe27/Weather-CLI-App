// Curried function to detect hot-and-dry days
// MaxTemp > 35 AND Humidity3pm < 30
const isHotAndDry = maxTemp => humidity => maxTemp > 35 && humidity < 30;

// Filters records where MaxTemp > 35 and Humidity3pm < 30
function filterHotAndDryDays(weatherRecords) {
    return weatherRecords.filter(record =>
        isHotAndDry(record.MaxTemp)(parseInt(record.Humidity3pm))
    );
}

// Curried function to match WindDir9am with target direction
const matchWindDir = direction => record => record.WindDir9am?.toUpperCase() === direction.toUpperCase();

// Filters records based on wind direction using partial application
function filterByDirection(direction, records) {
    return records.filter(matchWindDir(direction));
}

module.exports = {
    filterHotAndDryDays,
    filterByDirection
};
