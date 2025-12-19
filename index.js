let characters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "!", "?", "{", "}", "-", "+", "=", "[", "]", "|", "~", "`", "@"]

let generateButton = document.getElementById("generate-button")
let outputOne = document.getElementById("output-1")
let outputTwo = document.getElementById("output-2")

generateButton.addEventListener("click", function() {
    let passwordOne = []
    let passwordTwo = []
    
    for (let i = 0; i < 16; i++) {
        let passwordKeyOne = Math.floor(Math.random() * characters.length)
        let passwordKeyTwo = Math.floor(Math.random() * characters.length)

        passwordOne.push(characters[passwordKeyOne])
        passwordTwo.push(characters[passwordKeyTwo])
    }

    outputOne.textContent = passwordOne.join("")
    outputTwo.textContent = passwordOne.join("")
})