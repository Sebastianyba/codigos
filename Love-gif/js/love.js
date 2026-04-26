const PIECE_SIZE = 34;

const BIG_HEART_SHAPE = [
    '00110001100',
    '01111011110',
    '11111111111',
    '11111111111',
    '01111111110',
    '00111111100',
    '00011111000',
    '00001110000',
    '00000100000',
];

const LETTER_T = ['111', '010', '010', '010'];
const LETTER_E = ['111', '100', '110', '111'];
const LETTER_A = ['010', '101', '111', '101'];
const LETTER_M = ['101', '111', '101', '101'];
const LETTER_O = ['010', '101', '101', '010'];


const SHOOT_SPEED = 60;
const INITIAL_DELAY = 2600;
const LETTER_SPACING = PIECE_SIZE * 1.5;
const WORD_SPACING = PIECE_SIZE * 4;


document.addEventListener("DOMContentLoaded", () => {
    const mainContainer = document.getElementById('main-container');

    const heartOrigin = { x: window.innerWidth * 0.55, y: window.innerHeight * 0.38 };
    const wordsOrigin = { x: window.innerWidth * 0.55, y: window.innerHeight * 0.80 }; 

    setTimeout(() => {
        shootShape(BIG_HEART_SHAPE, mainContainer, heartOrigin).then(() => {
            animateWords(mainContainer, wordsOrigin);
        });
    }, INITIAL_DELAY);
});


async function animateWords(container, origin) {
    const shapes = [LETTER_T, LETTER_E, null, LETTER_A, LETTER_M, LETTER_O]; 
    const widths = shapes.map(s => s ? getShapeWidth(s) * PIECE_SIZE : WORD_SPACING);
    const totalWidth = widths.reduce((sum, w) => sum + w, 0) + LETTER_SPACING * 4;

    let currentOffset = -totalWidth / 2;

    for (const shape of shapes) {
        if (shape) {
            await shootShape(shape, container, origin, { x: currentOffset, y: 0 });
            currentOffset += getShapeWidth(shape) * PIECE_SIZE + LETTER_SPACING;
        } else {
            currentOffset += WORD_SPACING - LETTER_SPACING;
        }
    }
}


function shootShape(shapeArray, container, shapeOrigin, localOffset = { x: 0, y: 0 }) {
    return new Promise(resolve => {
        const shapeWidth = getShapeWidth(shapeArray) * PIECE_SIZE;
        const shapeHeight = shapeArray.length * PIECE_SIZE;
        const startX = shapeOrigin.x - shapeWidth / 2 + localOffset.x;
        const startY = shapeOrigin.y - shapeHeight / 2 + localOffset.y;

        const pieces = [];
        for (let y = 0; y < shapeArray.length; y++) {
            for (let x = 0; x < shapeArray[y].length; x++) {
                if (shapeArray[y][x] === '1') {
                    pieces.push({ x, y });
                }
            }
        }

        let pieceIndex = 0;
        const interval = setInterval(() => {
            if (pieceIndex >= pieces.length) {
                clearInterval(interval);
                resolve();
                return;
            }

            const pieceData = pieces[pieceIndex];
            const piece = document.createElement("div");
            piece.classList.add("heart-piece");

            const finalX = startX + pieceData.x * PIECE_SIZE;
            const finalY = startY + pieceData.y * PIECE_SIZE;

            piece.style.setProperty('--x', `${finalX}px`);
            piece.style.setProperty('--y', `${finalY}px`);

            container.appendChild(piece);
            pieceIndex++;
        }, SHOOT_SPEED);
    });
}

function getShapeWidth(shapeArray) {
    return Math.max(...shapeArray.map(row => row.length));
}