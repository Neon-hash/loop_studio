const hamburger = document.getElementById('ham');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', ()=>{
    nav.classList.toggle('active');
})