import { Person } from './Person.js';
import { salaryInfo } from './mixin.js';

class Employee extends Person
{
    #s;// private salary
    static count = 0;//static property
    constructor(name, id, age, salary)
    {
        super(name, id, age);
        this.#s = salary;
        Employee.count++;
    }
    displayInfo()
    {
        return `Name: ${this.n}, ID: ${this.i}, Age: ${this.a}`;
    }

    set salary(value)
    {
        if(value > 0)
        {
            this.#s = value;
        }
        else
        {
            console.log("Invalid salary");
            this.#s = 0;
        }
    }

    get salary()
    {
        return `Salary: ${this.#s} EGP`;
    }

    set age(value)
    {
        if(value >= 25 && value <= 80)
        {
            this.a = value;
        }
        else
        {
            console.log("Invalid age");
            this.a = 0;
        }
    }
    
    static displayHTRules()// static method
    {
        return `HT Rules: 
        1. Be punctual, 
        2. Respect your colleagues, 
        3. Maintain a clean workspace.`;
    }
}

Object.assign(Employee.prototype, salaryInfo);
export { Employee }