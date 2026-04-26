const fs = require('fs');

// Load and parse the JSON weather data
const raw = fs.readFileSync('weather.json', 'utf8');
const lines = raw.split('\n').map(l => l.trim()).filter(l => l !== '');
const weatherRecords = lines.map(line => JSON.parse(line));

// Create Prolog facts
const prologLines = weatherRecords.map((record, index) => {
    const day = index + 1;

    const rainToday = record.RainToday ? record.RainToday : 'Unknown';
    const rainTomorrow = record.RainTomorrow ? record.RainTomorrow : 'Unknown';
    const maxTemp = record.MaxTemp !== undefined ? record.MaxTemp : 'null';
    const windGust = record.WindGustSpeed !== undefined ? record.WindGustSpeed : 'null';

    return `weather(day(${day}), "${rainToday}", "${rainTomorrow}", ${maxTemp}, ${windGust}).`;
});

// Write to knowledgebase.pl
fs.writeFileSync('knowledgebase.pl', prologLines.join('\n'));

console.log(' Prolog knowledge base written to knowledgebase.pl');
