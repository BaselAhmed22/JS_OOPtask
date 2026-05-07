// mixin for salary info == > object with methods to be added to Employee class
export let salaryInfo = 
{
    showSalary()
    {
        return `Salary: ${this.s}`;
    },
    increaseSalary()
    {
        if(this.s < 10000)
        {
            this.s += this.s * 0.2;
        }
        else
        {
            this.s;
        }
    }
};