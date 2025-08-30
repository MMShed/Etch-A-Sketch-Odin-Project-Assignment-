const button = document.querySelector("button")

let default_width = 4

function generateGrid (width)
{    
    
    let container = document.querySelector("#container")

    container.innerHTML = ""
    
    const SQUARE_WIDTH = "50px"
    
    function createSquare (row)
    {
        let square = document.createElement("div")

        square.className = "square"

        square.style.width = SQUARE_WIDTH
        square.style.height = SQUARE_WIDTH

        square.style.margin = 0
        square.style.padding = 0

        square.style.borderStyle = "solid"

        row.appendChild(square)
    }
    
    

    for (let i = 0; i < width; i++)
    {
        let row = document.createElement("div")

        row.style.margin = 0
        row.style.padding = 0

        row.style.display = "flex"
        container.append(row)

        for (let j = 0; j < width; j++)
        {
            createSquare(row)
        }
    }

    // Turning it into a grid

    container.style.display = "flex"
    container.style.flexDirection = "column"    

    // Hover mechanics

    let squares = document.querySelectorAll(".square")

    squares.forEach ((square) => {
        square.addEventListener("mouseover", (element) =>{
            element.target.style.backgroundColor = "black"      
        })
    })
}

generateGrid(default_width)

button.addEventListener("click", (event) => {
    let new_width = window.prompt("Enter a new width for the grid. Make sure it's a valid number less than 20!")
    

    while (isNaN(new_width) || Number (new_width) > 20) {new_width = window.prompt("Enter a valid input")}
    
    new_width = Number(new_width)

    generateGrid(new_width)

})
