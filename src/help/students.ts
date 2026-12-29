class Student {
    name;
    choices;
    grade;
    advisor;
    constructor(name:string, grade:number, advisor:string, choices:Array<string>) {
        this.name = name;
        this.choices = choices;
        this.grade = grade;
        this.advisor = advisor;
    }
    toString() {
        let toReturn = this.name;
        for (let i=0; i<this.choices.length; i++) {
            toReturn += ` choice ${i+1}: ${this.choices[i]}`
        }
        return (toReturn);
    }
}
interface FinishedStudent {
    name: string,
    assignedTo: string,
    // -1 for choice number recieved indicates they did not get anything on their list
    choiceNumberRecieved: number,
    firstChoiceActivity: string
    grade: number,
    advisor: string
}
type StudentArray = Array<Array<string>>;

export { Student };
export type { StudentArray, FinishedStudent };
