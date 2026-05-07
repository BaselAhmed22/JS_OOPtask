# 🚀 Object-Oriented Programming (OOP) Task - JavaScript

## 📌 Project Overview
This project is a comprehensive demonstration of **Advanced JavaScript** and **Object-Oriented Programming (OOP)**. The goal was to build a structured system for an educational environment (Managing Persons, Employees, and Students) while strictly enforcing software design patterns such as **Abstraction**, **Encapsulation**, and **Modular Architecture**.

## 📄 Task Specification (PDF)
You can view the original task requirements directly below:

<p align="center">
  <embed src="NodeJs_Task.pdf" width="800px" height="1000px" type="application/pdf">
</p>

*If the PDF does not display correctly, you can [Download it here](./NodeJs_Task.pdf).*

---

## 📝 Theoretical Questions & Answers

### 1. Static Method vs. Member Method
* **Static Method:** Belongs to the class itself. It is stored once in memory and is not copied to every object. It is called directly using the class name (e.g., `Employee.displayHTRules()`).
* **Member Method:** Belongs to each specific instance (object). It is linked to every object created from the class, allowing it to access object-specific data using `this`.

### 2. Getters & Setters vs. Public Variables
* **Public Variables:** Offer no control; any value can be assigned to them without validation, which might lead to data corruption.
* **Getters & Setters:** Provide a layer of **Encapsulation**. `set` allows us to impose conditions (validation) before saving data, and `get` allows us to control how the data is viewed.

### 3. Method Overloading in JavaScript
* JavaScript does not support traditional method overloading (multiple functions with the same name).
* **Simulation:** We simulated overloading in `Course.js` using **Default Parameters**, allowing the constructor to handle different numbers of arguments gracefully.

### 4. Abstract Classes in JavaScript
* An **Abstract Class** is a base class designed solely for inheritance and cannot be instantiated on its own.
* **Implementation:** In `Person.js`, we prevented instantiation by checking `if (this.constructor === Person)`.

### 5. Sealed Classes in JavaScript
* A **Sealed Class** allows creating objects (instances) but prevents other classes from inheriting from it.
* **Implementation:** In `Student.js`, we checked `if (this.constructor !== Student)` to ensure no subclasses can be created.

### 6. Literal Objects vs. Classes
* **Literal Objects:** Used when we need a single, unique instance (Singleton) with specific properties (e.g., `ScientificDepartment`). It's simpler and doesn't require a constructor.
* **Classes:** Act as a "Blueprint" or template. We use them when we need to create multiple objects with the same structure but different data.

---

## 🛠️ File Structure
* `Person.js`: The base abstract class.
* `Employee.js`: Inherits from Person, includes static counts and salary mixins.
* `Student.js`: A sealed class handling student data and courses.
* `Course.js`: Handles course information with overloaded constructor simulation.
* `Mixins.js`: Contains reusable logic for salary operations.
* `tester.js`: Centralized testing logic and console outputs.
* `main.js`: The entry point of the application.

---

## 🚀 How to Run
1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone the repository to your local machine.
3. Make sure `package.json` contains `"type": "module"`.
4. Run the application using:
   ```bash
   node main.js