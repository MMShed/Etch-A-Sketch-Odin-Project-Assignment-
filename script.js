const [GRID_WIDTH, GRID_HEIGHT] = [4,4]

let grid = [
    [],
    [],
    [],
    []
]

let container = document.querySelector("#container")



function createSquare (x,y, row)
{
    const [WIDTH, HEIGHT] = ["50px", "50px"]

    let square = document.createElement("div")

    square.style.width = WIDTH
    square.style.height = HEIGHT

    square.style.borderStyle = "solid"

    row.appendChild(square)

    grid[x][y] = square
}

for (let i = 0; i < GRID_HEIGHT; i++)
{
    let row = document.createElement("div")
    row.style.display = "flex"
    container.append(row)
    for (let j = 0; j < GRID_WIDTH; j++)
    {
        createSquare(i,j, row)
    }
}

// Turning it into a grid

container.style.display = "flex"
container.style.flexDirection = "column"