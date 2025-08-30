const [GRID_WIDTH, GRID_HEIGHT] = [4,4]


function generateGrid (width, height)
{
    function createSquare (row)
    {
        const [WIDTH, HEIGHT] = ["50px", "50px"]

        let square = document.createElement("div")

        square.className = "square"

        square.style.width = WIDTH
        square.style.height = HEIGHT

        square.style.borderStyle = "solid"

        row.appendChild(square)
    }
    
    
    
    let container = document.querySelector("#container")

    for (let i = 0; i < GRID_HEIGHT; i++)
    {
        let row = document.createElement("div")
        row.style.display = "flex"
        container.append(row)

        for (let j = 0; j < GRID_WIDTH; j++)
        {
            createSquare(row)
        }
    }

    // Turning it into a grid

    container.style.display = "flex"
    container.style.flexDirection = "column"    
}



// Hover mechanics

let squares = document.querySelectorAll(".square")

squares.forEach ((square) => {
    square.addEventListener("mouseover", (element) =>{
        element.target.style.backgroundColor = "black"      
    })
})