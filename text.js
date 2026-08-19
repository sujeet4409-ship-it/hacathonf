// First Homework: Random joke generator

const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "I told my computer I needed a break, and it said no problem — it froze.",
  "Why was JavaScript sad? Because it didn't know how to null its feelings.",
  "Why do developers hate nature? It has too many bugs.",
  "Why did the function break up? Because it had too many arguments.",
  "CSS is like magic, until you try to center a div.",
  "I would tell you a UDP joke, but you might not get it.",
  "Why did the array go to therapy? It had too many issues.",
  "Debugging: being the detective in a crime movie where you are also the murderer.",
  "Why did the programmer quit his job? Because he didn't get arrays."
];

const box=document.getElementById('inerbox');
const head=document.querySelector('#head')
head.style.fontSize='30px'
 box.style.display='flex';
 box.style.justifyContent='center';
 box.style.alignItems='center';
 box.style.borderRadius='30px'
 box.style.backgroundColor='pink'

 const button=document.getElementById('btn');
 button.style.borderRadius='20px';
 button.style.backgroundColor='green'
 button.style.fontSize='20px'
 button.style.fontWeight='800'
 button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*10);
    head.textContent=jokes[index]
 })