let img = ["images/car1.jpg", "images/car2.jpg", "images/car3.jpg", "images/car4.jpg", "images/car5.jpg", "images/car6.jpg"]
let images = document.getElementById('images');
let num = 0
images.src = (img[num]);
// console.log(num);

function next() {
    if (num == img.length - 1) {
        num = 0;
    } else {
        num++;
    }
    images.src = (img[num]);
    // console.log(num);
}

function prev() {
    if (num == 0) {
        num = img.length - 1;
    } else {
        num--;
    }
    images.src = (img[num]);
    // console.log(num);
}