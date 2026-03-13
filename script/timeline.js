const memories = [
    {
        question: "Not a good choice?",
        options: ["Check if you chose the right guy..."],
        correct: 0,
        image: "photos/me.jpg",
        caption: "Is this really the one you love...??? ❤️"
    },
    {
        question: "Do you remember how i proposed you?",
        options: ["With flowers", "A Handmade Card", "A Sketch"],
        correct: 2,
        image: "photos/first_sketch.jpg",
        caption: "Correct, Was this the skecth!"
    },
    {
        question: "Do you remember where we first met?",
        options: ["Race-course", "Urban Desk Cafe", "Prernadham"],
        correct: 1,
        image: "photos/First_meet.jpg",
        caption: "Yes and you recited a poem of yours that day!"
    },
    {
        question: "Do you Want to know how i felt after having you in my life?",
        options: ["Yes, Tell me..."],
        correct: 0,
        image: "photos/what_i_feel.jpg",
        caption: "Yes and you recited a poem of yours that day!"
    },
    {
        question: "Where did we met next?",
        options: ["Sahityotsav Prernadham", "Race-Cource","Napple-Pizza"],
        correct: 0,
        image: "photos/sahityotsav1.jpg",
        caption: "Yes, you looked beatiful that day as always!"
    },
    {
        question: "Want to see another photo of that event?",
        options: ["Yes of course...!!!"],
        correct: 0,
        image: "photos/sahityotsav2.jpg",
        caption: "Here is one more!"
    },
    {
        question: "Lets see one more photo of that event...",
        options: ["Yes of course...!!!"],
        correct: 0,
        image: "photos/sahityotsav3.jpg",
        caption: "Here is one more!"
    },
    {
        question: "One more",
        options: ["Yes of course...!!!"],
        correct: 0,
        image: "photos/sahityotsav4.jpg",
        caption: "Here is one more!"
    },
    {
        question: "Last one i promise",
        options: ["Yes of course...!!!"],
        correct: 0,
        image: "photos/sahityotsav5.jpg",
        caption: "Here is one more!"
    },
    {
        question: "We did gave a promise when we sat togther...",
        options: ["Show me"],
        correct: 0,
        image: "photos/friendsforever.jpg",
        caption: "We both have that half heart with each other!"
    },
    {
        question: "You wore a sari and i wrote a poem on that... You remember the color of that sari?",
        options: ["Black","White","Red","Green"],
        correct: 3,
        image: "photos/greensari.jpg",
        caption: "Yes i loved this one by the way!"
    },
    {
        question: "Want to see what i wrote?",
        options: ["Yes show me"],
        correct: 0,
        image: "photos/greenshayri.jpg",
        caption: "Here it is...!!!"
    },
    {
        question: "Try to remember your sketch that i drew?",
        options: ["Show me"],
        correct: 0,
        image: "photos/second_sketch.jpg",
        caption: "Here it is...!!!"
    },
    {
        question: "Want to see one random videocall screenshot of us?",
        options: ["Yes. Show me"],
        correct: 0,
        image: "photos/videocall_beg.jpg",
        caption: "Here it is...!!!"
    },
    {
        question: "After that where we would have met any idea?",
        options: ["Rajkot","Junagadh","Any Other Place"],
        correct: 1,
        image: "photos/prernadham1.jpg",
        caption: "Prernadham terrece...!!!"
    },
    {
        question: "Next day we went to Jatashankar",
        options: ["Yes i remember"],
        correct: 0,
        image: "photos/jatashankar1.jpg",
        caption: "We sat many times inbetween...!!!"
    },
    {
        question: "Want to see another photo of Jatashankar?",
        options: ["Yes Yes"],
        correct: 0,
        image: "photos/jatashankar2.jpg",
        caption: "Here it is...!!!"
    },
    {
        question: "Let's see one more",
        options: ["Yes Yes"],
        correct: 0,
        image: "photos/jatashankar3.jpg",
        caption: "Here it is...!!!"
    },
    {
        question: "Last one i promise",
        options: ["Ok Go On"],
        correct: 0,
        image: "photos/jatashankar4.jpg",
        caption: "I Love You The Most...!!!"
    },
    {
        question: "Do you remember your first Birthday Gift?",
        options: ["A Bear","A Girrafe","A Monkey"],
        correct: 0,
        image: "photos/firstbdaygift.jpg",
        caption: "It took too much effort, But for you it worth it...!!!"
    },
    {
        question: "I gave you 3 books and You read that and Told me thank in your story?",
        options: ["Where"],
        correct: 0,
        image: "photos/bookthanks.jpg",
        caption: "Thank God! It's Fortunate that you are not mute...!!!"
    },
    {
        question: "I don't remember what was the occation but you first time wrote my initial in mehendi",
        options: ["Show me"],
        correct: 0,
        image: "photos/first_mehendi.jpg",
        caption: "It was really hard to even notice if it was there...!!!"
    },
    {
        question: "What food you love the most?",
        options: ["Pizza","Dhosa","Dal","Aloo Paratha","Pauva"],
        correct: 2,
        image: "photos/dal_lover.jpg",
        caption: "You look so passionate...!!!"
    },
    {
        question: "Which was the place where we met the most?",
        options: ["Junagadg","Race-Course","Pradhyamn Park","Narsih Mehta Garden"],
        correct: 1,
        image: "photos/random_meet.jpg",
        caption: "Right. And this one is my favorite of that memory...!!!"
    },
    {
        question: "Do you want to know which of your photo i find most Beatiful?",
        options: ["No. Tell me..."],
        correct: 0,
        image: "photos/best_img.jpg",
        caption: "I Love You...!!!"
    }
];

let currentIndex = 0;

function initMemory() {
    lucide.createIcons();
    const current = memories[currentIndex];
    
    // Progress Bar Logic
    const progress = (currentIndex / memories.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Reset Views
    document.getElementById('questionSection').style.display = 'block';
    document.getElementById('photoSection').classList.add('hidden');

    // Set Content
    document.getElementById('questionText').innerText = current.question;
    const optionsGrid = document.getElementById('optionsGrid');
    optionsGrid.innerHTML = '';

    current.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsGrid.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const current = memories[currentIndex];
    if (selected === current.correct) {
        showPhoto(current);
    } else {
        const box = document.getElementById('memoryBox');
        box.classList.add('shake');
        setTimeout(() => box.classList.remove('shake'), 500);
    }
}

function showPhoto(current) {
    // Hide Question, Show Photo
    document.getElementById('questionSection').style.display = 'none';
    const photoSection = document.getElementById('photoSection');
    photoSection.classList.remove('hidden');
    
    document.getElementById('memoryImage').src = current.image;
    document.getElementById('captionText').innerText = current.caption;
    
    lucide.createIcons();
}

function nextQuestion() {
    if (currentIndex < memories.length - 1) {
        currentIndex++;
        initMemory();
    } else {
        // Final reveal or redirect
        document.getElementById('progress-bar').style.width = `100%`;
        alert("You've unlocked all our memories! I love you so much!");
    }
}

// Background Animation
const container = document.getElementById('hearts');
for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-shape';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(heart);
}

initMemory();