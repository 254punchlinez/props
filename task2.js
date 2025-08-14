// 2. Power of Two Checker
function isPowerOfTwo(n) {
  // A number is a power of 2 if:
  // 1. It's positive
  // 2. It has only one bit set (n & (n-1)) === 0
  return n > 0 && (n & (n - 1)) === 0
}

function testPowerOfTwo() {
  console.log("=== Power of Two Tests ===")

  const testCases = [1, 2, 4, 6, 8, 16, 32, 64, 100, 128]

  testCases.forEach((num) => {
    const result = isPowerOfTwo(num)
    console.log(`${num} => ${result}`)
  })
}

// Run tests
testPowerOfTwo()

// Examples from the assignment
console.log("\n=== Assignment Examples ===")
console.log(`8 => ${isPowerOfTwo(8)}`) // true
console.log(`6 => ${isPowerOfTwo(6)}`) // false

// Enable user input to check if a number is a power of two
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})

readline.question('\nEnter a number to check if it is a power of 2: ', (input) => {
  const num = parseInt(input, 10)
  if (isNaN(num) || num < 1) {
    console.log('Please enter a valid positive integer.')
  } else {
    const result = isPowerOfTwo(num)
    console.log(`${num} => ${result}`)
  }
  readline.close()
})
