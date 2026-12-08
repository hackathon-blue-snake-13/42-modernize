/**
 * Account Manager - Modernized from COBOL to Node.js
 * Handles student fees, cafeteria accounts, and school supplies purchases
 */

const readline = require('readline');

class AccountManager {
  constructor() {
    this.balance = 1000.00;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  /**
   * Display the main menu and get user choice
   */
  displayMenu() {
    console.log('--------------------------------');
    console.log('Account Management System');
    console.log('1. View Balance');
    console.log('2. Credit Account');
    console.log('3. Debit Account');
    console.log('4. Exit');
    console.log('--------------------------------');
  }

  /**
   * View current account balance
   */
  viewBalance() {
    console.log(`Current balance: $${this.balance.toFixed(2)}`);
  }

  /**
   * Credit amount to account
   */
  creditAccount(amount) {
    this.balance += amount;
    console.log(`Amount credited. New balance: $${this.balance.toFixed(2)}`);
  }

  /**
   * Debit amount from account
   */
  debitAccount(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      console.log(`Amount debited. New balance: $${this.balance.toFixed(2)}`);
      return true;
    } else {
      console.log('Insufficient funds for this debit.');
      return false;
    }
  }

  /**
   * Prompt user for numeric input
   */
  promptForAmount() {
    return new Promise((resolve) => {
      this.rl.question('Enter amount: ', (input) => {
        const amount = parseFloat(input);
        if (isNaN(amount) || amount < 0) {
          console.log('Invalid amount. Please enter a positive number.');
          resolve(null);
        } else {
          resolve(amount);
        }
      });
    });
  }

  /**
   * Prompt user for menu choice
   */
  promptForChoice() {
    return new Promise((resolve) => {
      this.rl.question('Enter your choice (1-4): ', (input) => {
        resolve(parseInt(input, 10));
      });
    });
  }

  /**
   * Main program loop
   */
  async run() {
    let continueFlag = true;

    while (continueFlag) {
      this.displayMenu();
      const choice = await this.promptForChoice();

      switch (choice) {
        case 1:
          this.viewBalance();
          break;
        case 2:
          const creditAmount = await this.promptForAmount();
          if (creditAmount !== null) {
            this.creditAccount(creditAmount);
          }
          break;
        case 3:
          const debitAmount = await this.promptForAmount();
          if (debitAmount !== null) {
            this.debitAccount(debitAmount);
          }
          break;
        case 4:
          continueFlag = false;
          break;
        default:
          console.log('Invalid choice, please select 1-4.');
      }
    }

    console.log('Exiting the program. Goodbye!');
    this.rl.close();
  }
}

// Run the application
const manager = new AccountManager();
manager.run();
