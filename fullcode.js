class Person //abstract class
{
    constructor(name, id, age)
    {
        this.n = name;
        this.i = id;
        this.a = age;
        if(this.constructor === Person)
        {
            throw new Error("Cannot instantiate abstract class");
        }
    }
    set age(value)
    {
        if(value >= 5 && value <= 80)
        {
            this.a = value;
        }
        else
        {
            console.log("Invalid age");
            this.a = 0;
        }
    }
    displayInfo()
    {
        return `Name: ${this.n}, ID: ${this.i}, Age: ${this.a}`;
    }
}

// mixin for salary info == > object with methods to be added to Employee class
let salaryInfo = 
{
    showSalary()
    {
        return `Salary: ${this.s}`;
    },
    increaseSalary()
    {
        if(this.s < 1000)
        {
            this.s += this.s * 0.2;
        }
        else
        {
            this.s;
        }

    }
};


class Employee extends Person
{
    #s;// private salary
    static count = 0;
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
    
    static displayHTRules()
    {
        return `HT Rules: 
        1. Be punctual, 
        2. Respect your colleagues, 
        3. Maintain a clean workspace.`;
    }
}
Object.assign(Employee.prototype, salaryInfo);


class Course
{
    constructor(name, code = "BASE100")
    {
        this.n = name;
        this.c = code;
    }
}

class Student extends Person //sealed class
{
    #g;// private grade
    constructor(name, id, age, grade)
    {
        super(name, id, age);
        this.#g = grade;
        this.courses = [];
        if(this.constructor !== Student)
        {
            throw new Error("Cannot instantiate sealed class");
        }
    }

    set grade(value)
    {
        if(value >= 0 && value <= 100)
        {
            this.#g = value;
        }
        else
        {
            console.log("Invalid grade");
            this.#g = 0;
        }
    }

    set age(value)
    {
        if(value >= 5 && value <= 23)
        {
            this.a = value;
        }
        else
        {
            console.log("Invalid age");
            this.a = 0;
        }
    }

    get grade()
    {
        if(this.#g >= 93)
        {
            return `Grade: ${this.#g} (Excellent)`;
        }
        else if(this.#g >= 85 && this.#g < 93)
        {
            return `Grade: ${this.#g} (Very Good)`;
        }
        else if(this.#g >= 75 && this.#g < 85)
        {
            return `Grade: ${this.#g} (Good)`;
        }
        else if(this.#g >= 60 && this.#g < 75)
        {
            return `Grade: ${this.#g} (Acceptable)`;
        }
        else
        {
            return `Grade: ${this.#g} (Fail)`;
        }
    }

    addCourse(course)
    {
        if(course instanceof Course)
        {
            this.courses.push(course);
        }
        else
        {
            console.log("Invalid course");
        }
    }
    displayInfo()
    {
        return `Name: ${this.n}, ID: ${this.i}, Age: ${this.a}, Grade: ${this.#g}`;
    }

}