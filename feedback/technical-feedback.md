# Technical Coding Feedback

## Overview Takeaways

Your code demonstrates good understanding of JavaScript classes and encapsulation concepts. The Rectangle, Vehicle, and BankAccount classes are correctly implemented. However, there are critical issues with the `PasswordManager` and `TodoList` classes: they use closures (local variables) instead of private fields (`#`), which will cause the tests to fail because the tests expect private fields that cannot be accessed directly.

## Inline Feedback

### Rectangle Class

**Lines 1-18**: The `Rectangle` class is correctly implemented. All methods work as expected.

### Vehicle Class

**Lines 20-40**: The `Vehicle` class is correctly implemented. Excellent use of default parameter for `color` and proper initialization of `passengers` in the constructor.

### PasswordManager Class

**Lines 42-58**: The `PasswordManager` class has a critical issue. You're using a closure with a local variable `_password` instead of a private field (`#password`).

**Line 44**: `let _password = password;` creates a local variable, not a private field. The tests expect a private field that cannot be accessed directly (e.g., `myPW.password` should be `undefined`).

**Suggestion**: Use a private field instead:
```js
class PasswordManager {
  #password;
  
  constructor(password) {
    this.#password = password;
  }
  
  checkPassword(attempt) {
    return attempt === this.#password;
  }
  
  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#password) {
      this.#password = newPassword;
      return true;
    }
    return false;
  }
}
```

### TodoList Class

**Lines 60-82**: The `TodoList` class has the same issue - it uses a closure with a local variable `items` instead of a private field (`#items`).

**Line 63**: `const items = [];` creates a local variable, not a private field. The tests expect a private field that cannot be accessed directly (e.g., `groceryList.items` should be `undefined`).

**Suggestion**: Use a private field instead:
```js
class TodoList {
  #items = [];
  
  constructor(title) {
    this.title = title;
  }
  
  addItem(description) {
    this.#items.push(description);
    return this.#items.length;
  }
  
  removeItem(description) {
    const index = this.#items.indexOf(description);
    if (index !== -1) {
      return this.#items.splice(index, 1)[0];
    }
    return null;
  }
  
  getItems() {
    return [...this.#items];
  }
}
```

### BankAccount Class

**Lines 84-117**: The `BankAccount` class is excellently implemented with proper use of private fields and private static properties. All methods are correctly implemented.

**Line 85**: Excellent use of private static field `#totalHoldings` - this is good encapsulation practice.

**Line 115**: Good use of `parseFloat()` and `toFixed(2)` to handle potential floating-point precision issues.

## Code Quality Observations

### Strengths

1. **Excellent Encapsulation in BankAccount**: Proper use of private fields (`#balance`) and private static fields (`static #totalHoldings`).
2. **Correct Logic**: The logic in PasswordManager and TodoList is correct, but the implementation approach needs to change.
3. **Clean Structure**: Classes are well-organized with clear separation between constructors and methods.
4. **Good Formatting**: Consistent spacing and formatting throughout.

### Areas for Improvement

1. **Use Private Fields, Not Closures**: The `PasswordManager` and `TodoList` classes need to use private fields (`#`) instead of closures. While closures work for encapsulation, the assignment specifically requires private fields, and the tests check for them.
2. **Understanding Private Fields**: Private fields (`#field`) are a JavaScript class feature that makes properties truly inaccessible from outside the class, which is what the tests expect.

## Summary

Your code logic is correct, but the `PasswordManager` and `TodoList` classes need to be refactored to use private fields (`#password` and `#items`) instead of closures. The tests specifically check that these properties cannot be accessed directly (e.g., `myPW.password` should be `undefined`), which requires using the `#` syntax for private fields. Once you make this change, your code should pass all tests. The Rectangle, Vehicle, and BankAccount classes are excellent!

