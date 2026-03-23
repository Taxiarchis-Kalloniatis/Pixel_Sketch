console.log("hello")

// Initialize canvas
const canvas = document.getElementById("canvas")
canvas.width = 320;
canvas.height = 320;
const context = canvas.getContext("2d");

let isDrawing = false;
let lastX = -1;
let lastY = -1;
// Event when we click on the canvas
canvas.addEventListener('mousedown', (event) => {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    // Calculate coordinates relative to the canvas
    let x = Math.floor((event.clientX - rect.left)/20);
    let y = Math.floor((event.clientY - rect.top)/20);
    console.log(`x:${x} y:${y}`);
    draw(x, y);
    lastX = x;
    lastY = y;
});
canvas.addEventListener('mousemove', (event) => {
    if (isDrawing){
        const rect = canvas.getBoundingClientRect();
        // Calculate coordinates relative to the canvas
        let x = Math.floor((event.clientX - rect.left)/20);
        let y = Math.floor((event.clientY - rect.top)/20);
        if (x===lastX && y === lastY) return;
        console.log(`x:${x} y:${y}`);
        draw(x, y);
    }
    
});
window.addEventListener('mouseup', (event) => {
    isDrawing = false;
});


// List of pixels
let pixels = []

// Get random color
const getRandomHexColor = () => {
    // Define an array of hexadecimal digits
    const hexChars = [
        '0',
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        'A',
        'B',
        'C',
        'D',
        'E',
        'F',
    ];
    // Generate an array of six random indices from 0 to 15
    const hexIndices = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * 16)
    );
    // Map each index to its corresponding hex digit and join them into a string
    const hexCode = hexIndices.map((i) => hexChars[i]).join('');
    // Return the string with a "#" prefix
    return `#${hexCode}`;
};

// Random id func
function uuidv4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}


class Pixel{
    constructor(x, y, color){
        this.x = x;
        this.y = y;
        this.color = color;
        this.id = uuidv4();
    }
    recolor(newColor){
        this.color = newColor;
    }
}

function render(){
    // Clear the canvas first
    context.clearRect(0,0, canvas.width, canvas.height);
    // Draw the pixels
    pixels.forEach((pixel, index) => {
        context.fillStyle = pixel.color;
        context.fillRect(pixel.x*10, pixel.y*10, 10, 10);
    });
}

function draw(x, y){
    let newPixel = new Pixel(x, y, "FF0000");
    pixels.push(newPixel);
    render()
}



