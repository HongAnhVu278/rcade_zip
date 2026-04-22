import './style.css'
import { PLAYER_1, SYSTEM } from '@rcade/plugin-input-classic'

// first step: draw the grid 

// draw line with arrow keys
// using a set

const app = document.querySelector<HTMLDivElement>('#app')!
const cellHTML = Array(6 * 6)
.fill(null)
.map((_, i) => `<div class="cell" data-index="${i}"></div>`)
.join('')

app.innerHTML = `
<div class="container">
${cellHTML}
</div>
`

const cells = [...document.querySelectorAll<HTMLDivElement>('.cell')!]
const activeCells = new Set<number>()
let currActiveCell = 10
let hasUpdatedActive = false

function update() {
    activeCells.add(currActiveCell)

    //update the move:color the active cell
    activeCells.forEach((cellIndex) => {
        cells[cellIndex].style.borderColor = cellIndex === currActiveCell ? "blue" : '';
        cells[cellIndex].style.backgroundColor = 'rebeccapurple';
    });

    // check the player move
    if (PLAYER_1.DPAD.up) { 
        if (!hasUpdatedActive && currActiveCell - 6 > 0) {
            currActiveCell = currActiveCell - 6
            hasUpdatedActive = true
        }
    }
    if (PLAYER_1.DPAD.down) { 
        if (!hasUpdatedActive && currActiveCell + 6 < cells.length) {
            currActiveCell = currActiveCell + 6
            hasUpdatedActive = true
        }
    }
    if (PLAYER_1.DPAD.left) {
        if(!hasUpdatedActive && currActiveCell > 0) {
            currActiveCell = currActiveCell - 1
            hasUpdatedActive = true
        }
    }
    if (PLAYER_1.DPAD.right) {
        if(!hasUpdatedActive && (currActiveCell + 1) % 6 !== 0) {
            currActiveCell = currActiveCell + 1
            hasUpdatedActive = true
        }
    }

    const hasNoInput = Object.values(PLAYER_1.DPAD).every((value) => !value)
    if (hasNoInput) {
        hasUpdatedActive = false;
    }

    requestAnimationFrame(update)
}

update()
