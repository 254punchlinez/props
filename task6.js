// 6. Payroll Calculation
class Payroll {
  calculate_employee_pay(baseSalary, hoursWorked) {
    console.log(`\nCalculating pay for: Base Salary: KES ${baseSalary}, Hours: ${hoursWorked}`);

    // Input validation
    if (baseSalary <= 0 || hoursWorked < 0) {
      console.log("Invalid input. Salary must be > 0 and hours ≥ 0.");
      return;
    }

    // Calculate hourly rate (assuming base salary is annual, convert to hourly)
    const hourlyRate = baseSalary / (52 * 40); // 52 weeks, 40 hours/week
    console.log(`Hourly rate: KES ${hourlyRate.toFixed(2)}`);

    // Calculate gross pay with overtime
    let grossPay;
    if (hoursWorked <= 40) {
      grossPay = hourlyRate * hoursWorked;
    } else {
      const regularPay = hourlyRate * 40;
      const overtimeHours = hoursWorked - 40;
      const overtimePay = overtimeHours * hourlyRate * 1.5;
      grossPay = regularPay + overtimePay;
      console.log(`Overtime hours: ${overtimeHours} at KES ${(hourlyRate * 1.5).toFixed(2)}/hour`);
    }

    console.log(`Gross pay: KES ${grossPay.toFixed(2)}`);

    // Apply progressive tax (example rates for Kenya, adjust as needed)
    let incomeTax = 0;
    if (grossPay <= 24000) {
      incomeTax = grossPay * 0.1;
    } else if (grossPay <= 32333) {
      incomeTax = 24000 * 0.1 + (grossPay - 24000) * 0.25;
    } else {
      incomeTax = 24000 * 0.1 + (32333 - 24000) * 0.25 + (grossPay - 32333) * 0.3;
    }
    console.log(`Income tax: KES ${incomeTax.toFixed(2)}`);

    // NSSF deduction (Kenya social security, example: 6% capped at KES 2,160)
    let nssf = grossPay * 0.06;
    if (nssf > 2160) nssf = 2160;
    console.log(`NSSF (6% capped at KES 2,160): KES ${nssf.toFixed(2)}`);

    // NHIF deduction (Kenya health insurance, simple flat for demo)
    let nhif = 500; // Flat rate for demonstration
    console.log(`NHIF (flat): KES ${nhif.toFixed(2)}`);

    // Calculate net pay
    const netPay = grossPay - incomeTax - nssf - nhif;
    console.log(`Net pay: KES ${netPay.toFixed(2)}`);

    return {
      grossPay: grossPay,
      incomeTax: incomeTax,
      nssf: nssf,
      nhif: nhif,
      netPay: netPay,
    };
  }
}

// Test the payroll system
function testPayroll() {
  console.log("=== Payroll System Tests ===");

  const payroll = new Payroll();

  // Test case 1: Regular hours, low income
  console.log("\nTest 1: 40 hours, KES 200,000 salary");
  payroll.calculate_employee_pay(200000, 40);

  // Test case 2: Overtime, medium income
  console.log("\nTest 2: 50 hours, KES 400,000 salary");
  payroll.calculate_employee_pay(400000, 50);

  // Test case 3: High income
  console.log("\nTest 3: 45 hours, KES 800,000 salary");
  payroll.calculate_employee_pay(800000, 45);
}

testPayroll()

// Allow employees to enter their own values
function employeePayrollInput() {
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  })

  readline.question('Enter your annual base salary (in KES): ', (salaryInput) => {
    const baseSalary = parseFloat(salaryInput)
    if (isNaN(baseSalary) || baseSalary <= 0) {
      console.log('Invalid salary. Please enter a positive number.')
      readline.close()
      return
    }
    readline.question('Enter hours worked this week: ', (hoursInput) => {
      const hoursWorked = parseFloat(hoursInput)
      if (isNaN(hoursWorked) || hoursWorked < 0) {
        console.log('Invalid hours. Please enter a non-negative number.')
        readline.close()
        return
      }
      const payroll = new Payroll()
      payroll.calculate_employee_pay(baseSalary, hoursWorked)
      readline.close()
    })
  })
}

// Main menu to let user specify the case type
function mainPayrollMenu() {
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  })

  console.log("Payroll System")
  console.log("1. Run Payroll System Tests (demo)")
  console.log("2. Enter your own payroll details")
  readline.question("Choose an option (1 or 2): ", (choice) => {
    if (choice === "1") {
      testPayroll()
      readline.close()
    } else if (choice === "2") {
      readline.close()
      employeePayrollInput()
    } else {
      console.log("Invalid option. Please run the program again and choose 1 or 2.")
      readline.close()
    }
  })
}

// Uncomment the next line to use the menu
mainPayrollMenu()
