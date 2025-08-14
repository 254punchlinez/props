// 5. Shopping Cart Calculation
class ShoppingCart {
  constructor() {
    this.products = []
  }

  addProduct(name, price, quantity = 1) {
    // Check if product already exists, update quantity if so
    const existing = this.products.find(p => p.name === name)
    if (existing) {
      existing.quantity += quantity
    } else {
      this.products.push({ name, price, quantity })
    }
  }

  removeProduct(name) {
    this.products = this.products.filter(p => p.name !== name)
  }

  updateQuantity(name, quantity) {
    const product = this.products.find(p => p.name === name)
    if (product) {
      product.quantity = quantity
    }
  }

  calculateTotal() {
    // Calculate subtotal
    const subtotal = this.products.reduce((total, product) => {
      return total + product.price * product.quantity
    }, 0)

    console.log("Cart items:")
    this.products.forEach(p => {
      console.log(`- ${p.name}: KES ${p.price.toFixed(2)} x ${p.quantity} = KES ${(p.price * p.quantity).toFixed(2)}`)
    })
    console.log(`Subtotal: KES ${subtotal.toFixed(2)}`)

    // Apply 10% discount if over KES 10,000
    let discountedTotal = subtotal
    if (subtotal > 10000) {
      discountedTotal = subtotal * 0.9
      console.log(`Discount applied (10%): -KES ${(subtotal - discountedTotal).toFixed(2)}`)
    }

    console.log(`After discount: KES ${discountedTotal.toFixed(2)}`)

    // Apply 8% sales tax
    const tax = discountedTotal * 0.08
    const finalTotal = discountedTotal + tax

    console.log(`Sales tax (8%): KES ${tax.toFixed(2)}`)
    console.log(`Final total: KES ${finalTotal.toFixed(2)}`)

    return {
      subtotal,
      discountedTotal,
      tax,
      finalTotal,
    }
  }
}

// Example usage
function demoShoppingCart() {
  console.log("=== Shopping Cart Demo ===")

  const cart = new ShoppingCart()
  cart.addProduct("T-shirt", 25.99, 2)
  cart.addProduct("Jeans", 45.99, 1)
  cart.addProduct("Sneakers", 59.99, 1)
  cart.addProduct("T-shirt", 25.99, 1) // Add more T-shirts

  // Remove an item
  cart.removeProduct("Jeans")

  // Update quantity
  cart.updateQuantity("Sneakers", 2)

  cart.calculateTotal()
}

// Example usage with cashier input
function cashierShoppingCart() {
  console.log("=== Shopping Cart (Cashier Input) ===")

  const cart = new ShoppingCart()
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  })

  function askForItem() {
    readline.question('\nEnter product name (or type "done" to finish): ', (name) => {
      if (name.trim().toLowerCase() === "done") {
        cart.calculateTotal()
        readline.close()
        return
      }
      readline.question('Enter price: ', (priceInput) => {
        const price = parseFloat(priceInput)
        if (isNaN(price) || price < 0) {
          console.log("Invalid price. Try again.")
          askForItem()
          return
        }
        readline.question('Enter quantity: ', (qtyInput) => {
          const quantity = parseInt(qtyInput, 10)
          if (isNaN(quantity) || quantity < 1) {
            console.log("Invalid quantity. Try again.")
            askForItem()
            return
          }
          cart.addProduct(name, price, quantity)
          askForItem()
        })
      })
    })
  }

  askForItem()
}

// Uncomment the next line to use cashier input mode
cashierShoppingCart()
// demoShoppingCart() // Comment out or remove this line if you only want cashier input
