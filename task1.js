// 1. Fibonacci Sequence up to user input
function generateFibonacci(limit) {
  console.log(`=== Fibonacci Sequence up to ${limit} ===`)

  const fibonacci = []
  let a = 0,
    b = 1

  // Add first two numbers
  fibonacci.push(a)
  if (b <= limit) fibonacci.push(b)

  // Generate sequence until we exceed the limit
  while (true) {
    const next = a + b
    if (next > limit) break

    fibonacci.push(next)
    a = b
    b = next
  }

  console.log(`Fibonacci numbers up to ${limit}:`, fibonacci)
  console.log("Count:", fibonacci.length)
  return fibonacci
}

// Prompt user for input (Node.js)
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})

readline.question('Enter the maximum number for the Fibonacci sequence (max 100): ', (input) => {
  const limit = parseInt(input, 10)
  if (isNaN(limit) || limit < 0 || limit > 100) {
    console.log('Please enter a valid non-negative number up to 100.')
    readline.close()
  } else {
    const result = generateFibonacci(limit)
    console.log('Fibonacci sequence:', result.join(', '))
    readline.close()
  }
})
