import { Person } from './Person.js';
import { Course } from './Course.js';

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
export { Student };