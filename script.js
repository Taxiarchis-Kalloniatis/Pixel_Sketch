console.log("hello")

// Initialize canvas
const canvas = document.getElementById("canvas")
canvas.width = 320;
canvas.height = 320;
const context = canvas.getContext("2d");

// Logic for mouse behavior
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
    //console.log(`x:${x} y:${y}`);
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
        //console.log(`x:${x} y:${y}`);
        draw(x, y);
    }
    
});
window.addEventListener('mouseup', (event) => {
    isDrawing = false;
});

// Color for draw
const colors = {
    black: "#000000",
    darkGray: "#333333",
    gray: "#999999",
    lightGray: "#f4f4f4",
    white: "#ffffff",
    yellow: "#ffee00",
    gold: "#ffdf12",
    lightYellow: "#fff785",
    beige: "#F5F5DC",
    darkBeige: "#bd9f75",
    lightOrange: "#eda33b",
    orange: "#ff7300",
    darkBrown: "#442912",
    brown: "#704421",
    lightBrown: "#947154",
    darkRed: "#821818",
    red: "#ff0000",
    lightRed: "#ff5c5c",
    darkBlue: "#34159b",
    blue: "#0008ff",
    lightBlue: "#a0a3ff",
    turquoise: "#3098a3",
    cyan: "#00e5ff",
    darkGreen: "#26882a",
    green: "#00ff0d",
    lightGreen: "#88ff9c",
    hotPink: "#ff00ee",
    pink: "#ff4df0",
    purple: "#c300ff",
    darkPurple: "#7b2994",
    sienna: "#af244e",
    eraser: "#00000000",

};
let currentColor = colors.black;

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

// Pixel class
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


function renderColors(){
    const palette = document.getElementById("palette");
    const clrLabel = document.getElementById("current-color");
    Object.entries(colors).forEach(([name, hex]) => {
        //console.log(name);
        let btn = document.createElement("button");

        // Styling the button
        btn.style.backgroundColor = hex;
        btn.className = 'color-swatch';
        btn.title = name; // Shows the color name on hover

        // Action when clicked
        btn.addEventListener('click', () => {
            //console.log(`Selected color: ${hex}`);
            currentColor = hex;
            clrLabel.innerHTML = name;
        });

        palette.appendChild(btn);
    });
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
    // logic if color is transparent
    if (currentColor === colors.eraser){
        // console.log("deleting?");
        // context.clearRect(x*10, y*10, 10, 10);
        // return;
        pixels = pixels.filter((pixel => {
            if (pixel.x == x && pixel.y == y) return false;
            else return true;
        }));
        render();
        return;
    }
    pixels = pixels.filter((pixel) => {
        if (pixel.x === x && pixel.y === y && pixel.color === currentColor) return false;
        else return true;
    });
    let newPixel = new Pixel(x, y, currentColor);
    pixels.push(newPixel);
    render()
}

function clearCanvas(){
    if (pixels.length === 0) return; // Can't clear an empty image
    let prompt = "Are you sure you want to clear your canvas?";
    if (confirm(prompt) == true){
        pixels = [];
        render();
    }
}

function exportPNG(){
    if (pixels.length === 0) return; // Don't export an empty image

    const dataURL = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "sketch.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function saveJSON() {
    if (pixels.length === 0) return; // Don't export an empty image

    // Serialize pixel list as JSON
    const data = JSON.stringify(pixels);

    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "save.json";
    link.click();

    URL.revokeObjectURL(url); // cleans up url because it allocated memory
}

function loadJSON(){
    // input the JSON file
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    
    input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const raw = JSON.parse(event.target.result);
            pixels = raw.map(p => Object.assign(new Pixel(), p));
            render();
        };
        reader.readAsText(file);
        
    });

    input.click();
}

renderColors();