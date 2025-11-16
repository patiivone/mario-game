const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const start = document.querySelector('.start');
const gameOver = document.querySelector('.game-over');

const audioStart = new Audio('./soung/audio_treme.mp3');
const audioGameOver = new Audio('./soung/audio_gameover.mp3');

let gameLoop;

const startGame = () => {
  gameOver.style.display = 'none';
  pipe.style.right = '0';
  mario.src = './img/mario.gif';
  mario.style.width = '150px';
  mario.style.bottom = '0';
  start.style.display = 'none';

  mario.classList.remove('mario-parado'); // remove efeito de "parado"
  pipe.classList.add('pipe-animation');   // começa a andar

  audioGameOver.pause();
  audioGameOver.currentTime = 0;

  audioStart.play();
  audioStart.currentTime = 0;

  lives = 3;
  lifeCount.textContent = lives;
};

const jump = () => {
  mario.classList.add('jump');
  setTimeout(() => {
    mario.classList.remove('jump');
  }, 800);
};

let lives = 3;
const lifeCount = document.getElementById('life-count');

const loop = () => {
  gameLoop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = parseInt(window.getComputedStyle(mario).bottom.replace('px', ''));

    // Verifica colisão
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
      lives--; // perde uma vida
      lifeCount.textContent = lives; // atualiza contador

      // Pausa animação do cano
      pipe.classList.remove('pipe-animation');
      pipe.style.right = `${pipePosition}px`;

      // Pausa pulo do Mario
      mario.classList.remove('jump');
      mario.style.bottom = `${marioPosition}px`;

      // Pausa áudio de fundo e toca som de colisão
      audioStart.pause();
      audioGameOver.play();

      setTimeout(() => {
        audioGameOver.pause();
      }, 3000);

      // Se vidas acabaram, mostra Game Over
      if (lives <= 0) {
        mario.src = './img/game-over.png';
        mario.style.width = '800px';
        mario.style.marginLeft = '50px';

        gameOver.style.display = 'flex';
        clearInterval(gameLoop);
      } else {
        // Se ainda tem vidas, reinicia o jogo após 2 segundos
        setTimeout(() => {
          mario.src = './img/mario.gif';
          mario.style.width = '150px';
          mario.style.marginLeft = '0';
          pipe.classList.add('pipe-animation');
        }, 2000);
      }
    }
  }, 10);
};

loop();

document.addEventListener('keypress', e => {
  if (e.key === ' ') jump();
  if (e.key === 'Enter') startGame();
});

document.addEventListener('touchstart', e => {
  if (e.touches.length) jump();
});