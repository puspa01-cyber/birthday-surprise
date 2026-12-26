document.addEventListener('DOMContentLoaded', () => {
  const blow = document.getElementById('blow-button');
  if (blow) {
    blow.addEventListener('click', () => {
      document.querySelectorAll('.candle').forEach(c => c.classList.remove('lit'));
      document.getElementById('wish-message').textContent = 'May every little wish find its way to you. ♡';
      blow.textContent = 'Wish sent with love! ✨';
      confetti();
    });
  }
  const gift = document.getElementById('surprise-gift');
  if (gift) gift.addEventListener('click', () => {
    document.getElementById('hidden-message').hidden = false;
    gift.hidden = true;
    confetti();
  });
});
function confetti() {
  const symbols = ['♡','✦','✿','୨୧','✧'];
  for (let i=0;i<28;i++) {
    const piece=document.createElement('span');
    piece.className='confetti'; piece.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    piece.style.left=Math.random()*100+'vw'; piece.style.animationDelay=Math.random()*.8+'s';
    document.body.appendChild(piece); setTimeout(()=>piece.remove(),3500);
  }
}