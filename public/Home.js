async function loadTopPlayers() {
    
    const players = await fetch('/players').then((results) => results.json());

    players.sort((a, b) => b.points - a.points);

    players.slice(0, 5).forEach((player) => {
        const slide = document.createElement('div');
        slide.setAttribute('class', 'swiper-slide');
        slide.textContent = `${player.playerName}: ${player.points} points`;
        document.getElementById('topPlayers').appendChild(slide);
    });

    new Swiper('.swiper', {
        pagination: { el: '.swiper-pagination' },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
}

window.onload = loadTopPlayers;