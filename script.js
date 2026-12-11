const button = document.querySelector('#surpriseBtn');
const surprise = document.querySelector('#surprise');
const openLetter = document.querySelector('#openLetter');
const letterCard = document.querySelector('#letterCard');
openLetter.addEventListener('click', () => {
  letterCard.classList.remove('locked');
  letterCard.classList.add('opened');
  setTimeout(() => document.querySelector('.letter-inside').scrollIntoView({behavior:'smooth', block:'start'}), 260);
});
button.addEventListener('click', () => {
  surprise.classList.toggle('show');
  button.textContent = surprise.classList.contains('show') ? 'you found it ♥' : 'tap for one more thing ✦';
});
