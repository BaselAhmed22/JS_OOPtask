export class Person //abstract class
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