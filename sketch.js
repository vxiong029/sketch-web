const clearBtn = document.getElementById('clear-button');

function createGrid() {
    const width = window.innerWidth;

    for (let i = 0; i < width; i++) {
        let grid = document.createElement('div');
        grid.className = 'grid';
        container.appendChild(grid);
    }

    listener();
}

function listener() {
    const grids = document.getElementsByClassName('grid');
    for (let i = 0; i < grids.length; i++) {
        grids[i].addEventListener('click', (e) => {
            // Check if the clicked element is a grid cell
            if (e.target.classList.contains('grid')) {
                e.target.style.backgroundColor = 'black';
            }
        });
    }
}

clearBtn.addEventListener('click', () => {
    const grids = document.getElementsByClassName('grid');
    for (let i = 0; i < grids.length; i++) {
        grids[i].style.backgroundColor = 'transparent';
    }
});

createGrid();