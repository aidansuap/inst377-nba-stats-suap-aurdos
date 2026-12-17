const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Comparisons.html', { root: __dirname });
});

app.get('/comparisons', async (req, res) => {
  console.log('Attempting to get all Comparisons');
  
  const { data, error } = await supabase.from('comparisons').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/comparison', async (req, res) => {
  console.log('Attempting to add Comparison');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const player1 = req.body.playerOne;
  const player2 = req.body.playerTwo;
 
  const player1ID = req.body.playerOneId;
  const player2ID = req.body.playerTwoId;

  const { data, error } = await supabase
    .from('comparisons')
    .insert([
      {
        player_one: player1,
        player_two: player2,
        player_one_id: player1ID, 
        player_two_id: player2ID,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/stats', async (req, res) => {
  console.log('Attempting to get player stats');
  const season = req.query.season || 2026;
  const isPlayoff = req.query.isPlayoff || false;
  const url = `https://api.server.nbaapi.com/api/playertotals?season=${season}&playerId=${req.query.playerId}&isPlayoff=${isPlayoff}&page=1&pageSize=5`;

  const stats = await fetch(url).then((result) => result.json());
  res.json(stats.data);
  
});

app.get('/players', async (req, res) => {
    console.log('Attempting to get players');

    const url = 'https://api.server.nbaapi.com/api/playertotals?season=2026&page=2&pageSize=1000&isPlayoff=False';
    const players = await fetch(url).then((results) => results.json());

    res.json(players.data);
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
