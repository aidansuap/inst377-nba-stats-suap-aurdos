async function loadPlayers(){ 
    const players = await fetch('/players').then((results) => results.json());

    players.sort((a, b) => {
        const lastNameA = a.playerName.split(' ')[1];
        const lastNameB = b.playerName.split(' ')[1];

        if (lastNameA > lastNameB) {
            return 1;
        }
        return -1;
    });

    players.forEach((player) => {
        const optionOne = document.createElement('option');
        optionOne.setAttribute('value', player.playerId);
        optionOne.textContent = player.playerName;
        document.getElementById('playerOne').appendChild(optionOne);

        const optionTwo = document.createElement('option');
        optionTwo.setAttribute('value', player.playerId);
        optionTwo.textContent = player.playerName;
        document.getElementById('playerTwo').appendChild(optionTwo);
    });

}

async function createComparison() {
  await fetch(`/comparison`, {
    method: 'POST',
    body: JSON.stringify({
      playerOne: `${document.getElementById('playerOne').selectedOptions[0].text}`,
      playerTwo: `${document.getElementById('playerTwo').selectedOptions[0].text}`,
      playerOneId: `${document.getElementById('playerOne').value}`,
      playerTwoId: `${document.getElementById('playerTwo').value}`,
    }),
    headers: {
      'content-type': 'application/json',
    },
  }).then((result) => result.json());

  await showStats();
  await loadComparisons();
}

async function showStats(){
  const playerOne = await fetch(`/stats?playerId=${document.getElementById('playerOne').value}`)
    .then((result) => result.json());
  const playerTwo = await fetch(`/stats?playerId=${document.getElementById('playerTwo').value}`)
    .then((result) => result.json());

    const players = [playerOne[0], playerTwo[0]];

  const table = document.getElementById('statsTable');
  table.innerHTML = `
    <tr>
      <th>Player</th>
      <th>Games</th>
      <th>Points</th>
      <th>Field Goal Percentage</th>
      <th>Assists</th>
    </tr>
  `;

  players.forEach((player) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${player.playerName}</td>
      <td>${player.games}</td>
      <td>${player.points}</td>
      <td>${player.fieldPercent}</td>
      <td>${player.assists}</td>
    `;

    table.appendChild(row);
  });

  createChart(players[0], players[1])
}

async function loadComparisons() {
  const comparisons = await fetch('/comparisons').then((result) => result.json());
  const table = document.getElementById('comparisonTable');
  table.innerHTML = '';

  comparisons.forEach((comparison) => {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.textContent = `${comparison.player_one} vs ${comparison.player_two}`;
    row.appendChild(cell);
    table.appendChild(row);
  });
}

function createChart(playerOne, playerTwo){
  const statsChart = document.getElementById('statsChart');

  const data = {
    labels: ['Points', 'Assists'],
    datasets: [{
            label: playerOne.playerName,
            data: [playerOne.points, playerOne.assists],
            backgroundColor: 'blue'
        }, {
            label: playerTwo.playerName,
            data: [playerTwo.points, playerTwo.assists],
            backgroundColor: 'red'
        }]
  };

  const config = {
        type: 'bar',
        data: data,
    };
  
  if(Chart.getChart(statsChart)){
    Chart.getChart(statsChart).destroy();
  }

  new Chart(statsChart, config);
}

window.onload = () => {
    loadPlayers();
    loadComparisons();
};