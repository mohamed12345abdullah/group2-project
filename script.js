// Image Slider Logic
var index = 0;
var sliderContainer = document.getElementById("image-slider"); 
var images = sliderContainer.querySelectorAll("img"); 

function nextImage(){
    images[index].classList.remove("event");
    index++;
    if(index >= images.length){
        index = 0; 
    }
    images[index].classList.add("event");
}
function prevImage(){
    images[index].classList.remove("event");
    index--;
    if(index < 0){
        index = images.length - 1;
    }
    images[index].classList.add("event");
}

// Optional: Auto-play slider (uncomment to activate)
// setInterval(function() {
//     nextImage();
// }, 3000); // Change image every 3 seconds

// Dark Mode Toggle Logic
document.addEventListener('DOMContentLoaded', function() {
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;

    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }

    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });
});



var menu = document.querySelector('.menu');
menu.addEventListener('click', function() {
    const navbar1 = document.querySelector('.navbar2');
    const navbar2 = document.querySelector('.navbar1');
    navbar1.classList.toggle('active');
    navbar2.classList.toggle('active');
});


var portrait = document.querySelector('.portrait');
portrait.addEventListener('click', function() {
    const body = document.body;
    body.classList.toggle('active');
});



