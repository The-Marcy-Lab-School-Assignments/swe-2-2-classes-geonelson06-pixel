class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }

  getArea() {
    return this.length * this.width;
  }

  getPerimeter() {
    return 2 * (this.length + this.width);
  }

  isSquare() {
    return this.length === this.width;
  }
}

class Vehicle {
  constructor(type, capacity, color = 'black') {
    this.type = type;
    this.capacity = capacity;
    this.color = color;
    this.passengers = [];
  }

  paint(color) {
    this.color = color;
    return this.color;
  }

  addPassenger(passenger) {
    if (this.passengers.length < this.capacity) {
      this.passengers.push(passenger);
      return this.passengers.length;
    }
    return -1;
  }
}

class PasswordManager {
  constructor(password) {
    let _password = password;

    this.checkPassword = function (attempt) {
      return attempt === _password;
    };

    this.setPassword = function (oldPassword, newPassword) {
      if (oldPassword === _password) {
        _password = newPassword;
        return true;
      }
      return false;
    };
  }
}

class TodoList {
  constructor(title) {
    this.title = title;
    const items = [];

    this.addItem = function (description) {
      items.push(description);
      return items.length;
    };

    this.removeItem = function (description) {
      const index = items.indexOf(description);
      if (index !== -1) {
        return items.splice(index, 1)[0];
      }
      return null;
    };

    this.getItems = function () {
      return [...items];
    };
  }
}

class BankAccount {
  static #totalHoldings = 0; // private static variable for all balances
  #balance; // private instance variable

  constructor(firstName, lastName, balance = 0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = balance;
    BankAccount.#totalHoldings += balance;
  }

  deposit(amount) {
    this.#balance += amount;
    BankAccount.#totalHoldings += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      return "You do not have enough funds.";
    }
    this.#balance -= amount;
    BankAccount.#totalHoldings -= amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`;
  }

  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  static getTotalHoldings() {
    return parseFloat(BankAccount.#totalHoldings.toFixed(2));
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
