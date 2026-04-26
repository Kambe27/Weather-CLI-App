# Weather CLI App (Node.js + Prolog)

Welcome to the Weather CLI App — a simple terminal-based weather data analyzer powered by JavaScript and Prolog! This project reads weather data from a JSON file and lets you explore insights using a friendly command-line interface. You can also convert the same dataset into Prolog facts for logic-based querying.

---

## Project Structure

```
├── weatherApp.js           # Main CLI app
├── weather.json            # Raw weather data (1 JSON object per line)
├── weatherAnalysis.js      # Filters, counters & display logic
├── weatherProcessor.js     # Adds daily range and sorts records
├── functionalWeatherOps.js # Functional-style filters (hot/dry, wind direction)
├── jsontoprolog.js         # Converts weather.json into Prolog facts
├── knowledgebase.pl        # Generated Prolog knowledge base
```

---

## How to Use

### 1. Run the CLI App

```bash
node weatherApp.js
```

This launches an interactive menu where you can:

- View all weather records
- Find extreme days (MaxTemp > 35 or WindGust > 40)
- Count rainy days
- Add & view Daily Temperature Range (Max - Min)
- Sort by MaxTemp, Rainfall, and Humidity3pm
- Detect hot & dry days
- Filter by wind direction (9am or 3pm)

Each output is tagged with the day number (e.g., `Day 42`) so you can trace it back to the dataset.

---

### 2. Convert JSON to Prolog

Want to analyze the data in Prolog instead?

Run this:

```bash
node jsontoprolog.js
```

This will create a file called `knowledgebase.pl` that contains all your weather data as Prolog facts in the format:

```prolog
weather(day(1), "Yes", "No", 25.3, 39).
```

You can then load this into SWI-Prolog like so:

```prolog
?- [knowledgebase].
```

And query it like:

```prolog
?- weather(Day, _, "Yes", _, _).
```

---

## Notes

- Missing values in JSON are converted to `"na"` depending on the field.
- The CLI app handles parsing, formatting, and calculations — just run and explore!
- Prolog version is purely for logic-based querying.

---

## Requirements

- Node.js (v14+ recommended)
- SWI-Prolog (optional, for `.pl` usage)

---

