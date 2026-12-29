import { shuffleArray } from "../help/misc";
import { Student } from "../help/students";

type Orderer = (students:Student[]) => Student[]

const egalitarianOrderer:Orderer = (students) => {
    return( shuffleArray(students));
}
const seniorPriorityOrderer:Orderer = (students) => {
    let seniors:Student[] = [];
    let everyoneElse:Student[] = [];
    for (let i=0; i<students.length; i++) {
        if (students[i].grade == 12) {
            seniors.push(students[i]);
        } else {
            everyoneElse.push(students[i]);
        }
    }
    seniors = shuffleArray(seniors);
    everyoneElse = shuffleArray(everyoneElse);
    // Makes a new array with seniors on the front and then everyone else after
    let toReturn = seniors.concat(everyoneElse);
    return toReturn;
}
const olderGradesPriorityOrderer:Orderer = (students) => {
    // Creates a grade with the student
    // Each index means a grade, like index 8 is 8th grade
    // The first part of the array should be unused

    //Initializes an array with empty arrays for "grades" 0-12
    let grades:Student[][] = [];
    for (let i=0; i<13; i++) {
        grades.push([]);
    }
    //appends students to the sub array with index of their grade
    for (let i=0; i<students.length; i++) {
        grades[students[i].grade].push(students[i]);
    }
    // Goes through each grades and shuffles it if it's not empty (the first ones should be unless its elementary school)
    for (let i=0; i<grades.length; i++) {
        if (grades[i].length > 1) {
            grades[i] = shuffleArray(grades[i]);
        }
    }
    // Go through the grades from oldest to youngest and add them to toReturn
    let toReturn:Student[] = [];
    for (let i=grades.length-1; i > -1; i--) {
        if (grades[i].length > 0) {
            toReturn = toReturn.concat(grades[i]);
        }
    }
    return toReturn;
}

export {egalitarianOrderer, seniorPriorityOrderer, olderGradesPriorityOrderer};