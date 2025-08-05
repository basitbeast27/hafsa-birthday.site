// Save favorite memory and navigate
function saveMemoryAndContinue() {
  const memory = document.getElementById('memoryInput').value.trim();
  localStorage.setItem('hafsa_memory', memory);
  window.location.href = 'task2.html';
}

// Kitty selection logic
let selectedKitty = null;

function selectKitty(mood, imgElem) {
  document.querySelectorAll('.kitty-grid img').forEach(img => img.classList.remove('selected'));
  imgElem.classList.add('selected');
  selectedKitty = mood;
  document.getElementById('continueBtn').disabled = false;
}

function saveKittyAndContinue() {
  if (selectedKitty) {
    localStorage.setItem('hafsa_kitty_mood', selectedKitty);
    window.location.href = 'love_letter.html';
  }
}

// Display love letter with personal touch
function displayLoveLetter() {
  const memory = localStorage.getItem('hafsa_memory') || "our memories together";
  const kitty = localStorage.getItem('hafsa_kitty_mood') || "your lovely mood";
  const letter =
    `My dearest Hafsa,<br><br>
    Happy Birthday, my beautiful soulmate! 🎂<br>
    I am so grateful for every moment we share. Your favorite memory with me—<b>${memory}</b>—is also something I cherish deeply.<br><br>
    Today, you chose the "${kitty}" Hello Kitty, which makes me smile! No matter your mood, you light up my world every day.<br><br>
    Thank you for being you, for your love, your warmth, your laughter, and your kindness. I hope this little birthday journey made you feel as special as you truly are.<br><br>
    With all my love,<br>
    Basit 💖
    `;
  document.getElementById('personalLetter').innerHTML = letter;
}

// Confetti/hearts animation
function launchConfetti() {
  const container = document.querySelector('.animated-hearts');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-anim';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDelay = (Math.random() * 2) + 's';
    heart.style.fontSize = (24 + Math.random() * 24) + 'px';
    heart.textContent = ['💖','💗','💘','💝','💕','💞'][Math.floor(Math.random()*6)];
    container.appendChild(heart);
  }
}

// Simple heart float animation
const style = document.createElement('style');
style.textContent = `
.heart-anim {
  position: absolute;
  bottom: -40px;
  animation: floatUp 3.8s linear forwards;
  opacity: 0.66;
  pointer-events: none;
}
@keyframes floatUp {
  0% { transform: translateY(0) scale(1) rotate(0deg);}
  80% { opacity: 1;}
  100% { transform: translateY(-105vh) scale(1.2) rotate(24deg); opacity: 0;}
}
`;
document.head.appendChild(style);