// Simple interactivity: play audio, copy message, confetti + unblock flow
const nameDisplay = document.getElementById('nameDisplay');
const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('bdayAudio');
const unblockBtn = document.getElementById('unblockBtn');
const copyBtn = document.getElementById('copyMsg');
const confettiCanvas = document.getElementById('confettiCanvas');


// Customize text here
const friendName = 'Neha Kotian';
const usernameHint = '@neha_kotian'; // optional - replace with real IG username if known
const unblockMessage = `Hi ${friendName}, happy birthday! 🎂 I'm really sorry for what happened. I miss you — please unblock me on Instagram. Love, your friend.`;


// Set displayed name dynamically (in case you want to change in one place)
nameDisplay.textContent = friendName.split(' ')[0];


// Play / pause song
playBtn.addEventListener('click', ()=>{
if(audio.paused){audio.play(); playBtn.textContent = '⏸ Pause Song'}
else {audio.pause(); playBtn.textContent = '▶ Play Song'}
});


// Copy the friendly unblock message to clipboard
copyBtn.addEventListener('click', async ()=>{
try{
await navigator.clipboard.writeText(unblockMessage);
copyBtn.textContent = 'Copied!';
setTimeout(()=> copyBtn.textContent = 'Copy sweet message',1500);
}catch(e){
alert('Could not copy — select and copy manually:\n' + unblockMessage);
}
});


// Unblock button: tries to open Instagram DM URL (best-effort) and shows confetti
unblockBtn.addEventListener('click', ()=>{
// 1) show confetti
startConfetti();
// 2) open Instagram profile in a new tab (user can change usernameHint)
const igUrl = `https://www.instagram.com/chilli_sauce___/('@','')}`;
window.open(igUrl, '_blank');
});


// --- Confetti (very small light implementation) ---
function startConfetti(){}
const ctx = confettiCanvas.getContext('2d');
const W = confettiCanvas.width = window.innerWidth;
const H = confettiCanvas.height = window.innerHeight;
const pieces = [];
for(let i=0;i<80;i++){
pieces.push({x:Math.random()*W,y:Math.random()*H- H, r: Math.random()*6+4, d:Math.random()*40+10, vx:(Math.random()*2)-1, vy:Math.random()*3+1, color:['#ff5c9e','#ffd1ea','#ffb3d3'][Math.floor(Math.random()*3)]});
}