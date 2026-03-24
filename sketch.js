function createGrid() {
    const width = window.innerWidth;

    for (let i = 0; i < width; i++) {
        let grid = document.createElement('div');
        grid.className = 'grid';
        container.appendChild(grid);
    }
}