import { Employee } from './Employee.js';
import { Student } from './Student.js';
import { Course } from './Course.js';
import { ScientificDepartment } from './ScientificDepart.js';

export function getOutputs() 
{
const emp1 = new Employee("Basel", 101, 21, 9000);
const emp2 = new Employee("Sara", 102, 30, 12000);
const emp3 = new Employee("Omar", 103, 28, 11000);

console.log(emp1.displayInfo());
console.log(emp1.salary);
emp1.increaseSalary();
console.log("After increase:", emp1.salary);

console.log(emp2.displayInfo());
console.log(emp2.salary);
emp2.increaseSalary();
console.log("After increase:", emp2.salary);

console.log(emp3.displayInfo());
console.log(emp3.salary);
emp3.increaseSalary();
console.log("After increase:", emp3.salary);
console.log('-'.repeat(30));

console.log(Employee.displayHTRules());
console.log("Number of employees:", Employee.count);
console.log('-'.repeat(30));

console.log(ScientificDepartment.Address.display());
console.log('-'.repeat(30));

const std1 = new Student("Ahmed", 202, 20, 95);
console.log(std1.displayInfo());
std1.addCourse(new Course("DSA", "CS302"));
console.log(std1.courses);
}