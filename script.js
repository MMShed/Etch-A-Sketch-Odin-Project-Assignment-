let grid = [
    [],
    [],
    [],
    []
]

let container = document.querySelector("#container")



function createSquare (x,y)
{
    const [WIDTH, HEIGHT] = ["50px", "50px"]

    let square = document.createElement("div")

    square.style.width = WIDTH
    square.style.height = HEIGHT

    square.style.borderStyle = "solid"

    container.appendChild(square)

    grid[x][y] = square
}

for (let i = 0; i < 4; i++)
{
    for (let j = 0; j < 4; j++)
    {
        createSquare(i,j)
    }
}