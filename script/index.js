lucide.createIcons();

const container = document.getElementById('hearts');
for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-shape';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(heart);
}

function submit(){
    let yourname = document.getElementById('nickname').value;
    let hisname = document.getElementById('secret').value;

    if(yourname=='Dhara' && hisname=='Hiren'){
        window.location.href = 'timeline.html';
    }
}