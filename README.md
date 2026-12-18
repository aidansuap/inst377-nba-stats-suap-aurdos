# HoopCompare

HoopCompare is a website that lets users compare NBA player statistics from the 2025-26 season. Users select two of the top 50 scorers of the 2025-26 season and view their stats side by side in a table and a chart. Comparisons can also be saved and viewed later. The home page displays a slideshow of the top five scorers.

The website is designed for general managers, coaches, and fantasy basketball managers. Player statistics come from the NBA Statistics Go API, and saved comparisons are stored in Supabase.

**Live Site:** [HoopCompare](https://inst377-nba-stats-suap-aurdos.vercel.app)

## Target Browsers

HoopCompare is designed for desktop browsers on Windows and macOS:

- Google Chrome
- Safari
- Microsoft Edge

The website has not been designed or tested for mobile browsers on iOS or Android.

## Developer Manual

[Click here to view the Developer Manual.](#developer-manual-and-setup)

## Authors

Aidan Suapengco and Noah Aurdos, INST 377

---

## Developer Manual and Setup

### System Overview

HoopCompare uses HTML, CSS, and JavaScript for the frontend and Node.js and Express for the backend. Supabase stores saved comparisons, Chart.js displays player statistics, and Swiper displays the top five scorers on the home page.

### Installation

1. Install Node.js version 22 or newer and npm.
2. Clone or download the project repository.
3. Open a terminal in the main project directory.
4. Install all dependencies by running:

```bash
npm install
```

The project uses Express, Supabase, Body Parser, Dotenv, and Nodemon. Chart.js and Swiper are loaded through CDN links.

### Database Setup

Create or connect to a Supabase database with a table named `comparisons`. The table should include the following columns:

- `player_one`
- `player_two`
- `player_one_id`
- `player_two_id`

Create a `.env` file in the main project directory with your Supabase credentials.

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

Make sure the server has permission to read and insert records. Do not upload the `.env` file to GitHub.

### Running the Application

From the main project directory, run:

```bash
npm start
```

Once the server starts, open `http://localhost:3000` in your browser.

The application can also be deployed through Vercel using the included `vercel.json` file. The Supabase environment variables must also be configured in Vercel.

### Testing

There are currently no automated tests, and the `npm test` command is a placeholder. The application can be tested manually by:

1. Checking that all navigation links work.
2. Checking that the top five scorers appear on the home page.
3. Selecting two players and saving a comparison.
4. Checking that the table and chart display the correct statistics.
5. Refreshing the page to confirm that saved comparisons remain in the database.

### API Endpoints

#### GET /

Returns the home page of HoopCompare.

#### GET /players

Retrieves NBA player statistics for the 2025-26 regular season from the NBA Statistics Go API.

#### GET /stats

Retrieves statistics for a specific player. It accepts a player ID, season, and playoff status. The default is the 2025-26 regular season.

Example:

```text
/stats?playerId=PLAYER_ID&season=2026&isPlayoff=false
```

#### GET /comparisons

Retrieves all saved player comparisons from the Supabase database.

#### POST /comparison

Saves a new player comparison to the Supabase database. The request body contains both player names and their player IDs.

```json
{
    "playerOne": "Player One",
    "playerTwo": "Player Two",
    "playerOneId": "123",
    "playerTwoId": "456"
}
```

There are currently no PUT, PATCH, or DELETE endpoints.

### Known Bugs and Limitations

- The player dropdowns are currently limited to the top 50 scorers.
- Users can compare the same player or save duplicate comparisons.
- Saved comparisons cannot be edited, deleted, or reopened as charts.
- The website only displays the 2025-26 regular season by default.
- The website does not display clear error messages when the API or database fails.
- The website has not been optimized for mobile devices.

### Roadmap for Future Development

- Allow for a better way to search through all NBA players.
- Allow users to compare players across different seasons.
- Add more statistics, including rebounds, steals, and blocks.
- Allow users to reopen and delete saved comparisons.
- Add user accounts so users can manage their own comparisons.
- Improve error handling and mobile compatibility.
- Implement automated testing.
