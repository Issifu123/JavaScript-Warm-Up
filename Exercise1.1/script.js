
const btn = document.getElementById('action-btn');
const msg = document.getElementById('message');

btn.addEventListener('click', function(){
    msg.textContent = 'Javasript is now running!';
    btn.textContent = 'Done!'; 
});