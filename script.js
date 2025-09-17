
document.querySelectorAll('.planet').forEach(planet => {
  planet.addEventListener('click', () => {
    const name = planet.classList[1]; 
    alert(`You clicked on ${name.charAt(0).toUpperCase() + name.slice(1)}!`);
  });
});

document.addEventListener('click', () => {
    const audio = document.getElementById('space-audio');
    audio.muted = false;
    audio.play();
  });

