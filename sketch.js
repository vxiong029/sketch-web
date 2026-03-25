const clearBtn = document.getElementById('clear-button');
const container = document.getElementById('container');
const colorTool = document.getElementById('color');

function createGrid() {
    const width = window.innerWidth;

    for (let i = 0; i < width; i++) {
        let grid = document.createElement('div');
        grid.className = 'grid';
        container.appendChild(grid);
    }
}

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('grid')) {
        e.target.style.backgroundColor = colorTool.value;
    }
});

function clearGrid() {
    document.querySelectorAll('.grid').forEach(grid => {
        grid.style.backgroundColor = '';
    });
}

clearBtn.addEventListener('click', clearGrid);

createGrid();