// 4. Number Guessing Game - Single Guess Version
class GuessingGame {
  constructor() {
    this.targetNumber = Math.floor(Math.random() * 100) + 1
    this.guessCount = 0
    this.previousGuess = null
    this.gameOver = false
  }

  makeGuess(guess) {
    if (this.gameOver) {
      return "Game is already over! Start a new game."
    }

    if (guess < 1 || guess > 100) {
      this.gameOver = true
      return "OUT OF BOUNDS. Game Over."
    }

    this.guessCount++

    if (guess === this.targetNumber) {
      this.gameOver = true
      return `Congratulations! You've guessed correctly! It took you ${this.guessCount} guess.`
    }

    const distance = Math.abs(guess - this.targetNumber)

    this.previousGuess = guess
    this.gameOver = true
    return distance <= 10 ? "WARM! Game Over." : "COLD! Game Over."
  }

  reset() {
    this.targetNumber = Math.floor(Math.random() * 100) + 1
    this.guessCount = 0
    this.previousGuess = null
    this.gameOver = false
    console.log("New game started! Guess a number between 1 and 100.")
  }

  revealTarget() {
    return `Target number: ${this.targetNumber}`
  }
}

// Demo the game
function demoGuessingGame() {
  console.log("=== Number Guessing Game (Single Attempt) ===")

  const game = new GuessingGame()

  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  })

  readline.question('Guess a number between 1 and 100: ', (input) => {
    const guess = parseInt(input, 10)
    if (isNaN(guess)) {
      console.log('Invalid input. Please enter a number next time.')
    } else {
      const result = game.makeGuess(guess)
      console.log(result)
    }
    readline.close()
    process.exit(0)
  })
}

demoGuessingGame()