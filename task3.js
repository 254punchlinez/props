// 3. Capitalize First Letter of Each Word
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => {
      if (word.length === 0) return word
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(" ")
}

function testCapitalizeWords() {
  console.log("=== Capitalize Words Tests ===")

  const testCases = ["hi", "hello world", "javascript is awesome", "the quick brown fox", "a", ""]

  testCases.forEach((str) => {
    const result = capitalizeWords(str)
    console.log(`"${str}" => "${result}"`)
  })
}

// Run tests
testCapitalizeWords()

// Assignment example
console.log("\n=== Assignment Example ===")
console.log(`"hi" => "${capitalizeWords("hi")}"`) // "Hi"

// Enable user input to capitalize words
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})

readline.question('\nEnter a sentence to capitalize each word: ', (input) => {
  const result = capitalizeWords(input)
  console.log(`"${input}" => "${result}"`)
  readline.close()
})
