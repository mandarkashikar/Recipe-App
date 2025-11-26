# Recipe Recommendation App

A simple mode-based recipe recommendation application built with Express, SQLite, and Tailwind CSS.

## Features

- Select from different cooking modes (Quick, Comfort, Healthy, Dessert)
- Get random recipe recommendations based on selected mode
- Request new recipes if you don't like the current one
- Clean and modern UI with Tailwind CSS

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
.
├── server.js          # Express server and API routes
├── package.json       # Dependencies and scripts
├── public/            # Frontend files
│   ├── index.html    # Main HTML page
│   └── app.js        # Frontend JavaScript
└── recipes.db         # SQLite database (created automatically)
```

## API Endpoints

- `GET /api/modes` - Get all available recipe modes
- `GET /api/recipe/:mode` - Get a random recipe for a specific mode

## Technologies Used

- **Backend:** Express.js
- **Database:** SQLite3
- **Frontend:** HTML, CSS (Tailwind), JavaScript
- **Styling:** Tailwind CSS (via CDN)

## How It Works

1. The app loads available modes from the database
2. User selects a mode (Quick, Comfort, Healthy, or Dessert)
3. A random recipe matching that mode is displayed
4. User can request a new recipe or go back to mode selection

The database is automatically initialized with sample recipes when the server starts for the first time.

# Recipe-App
# Recipe-App
# Recipe-App
# Recipe-App
# Recipe-App
# Recipe-App
# Recipe-App
