import { unparse } from "papaparse";
import { FinishedStudent } from "./students";
import { saveAs } from "file-saver";
interface OutputFinishedStudent {
    name: string,
    assignedTo: string,
    advisor: string,
    grade: number
}
function finishedStudentsToOutputFinishedStudents(students: FinishedStudent[]):OutputFinishedStudent[] {
    return students.map((student)=>{return {name: student.name, assignedTo: student.assignedTo, advisor: student.advisor, grade: student.grade}});
}
function downloadCsv(csvText:string, fileName: string) {
    const blob = new Blob([csvText], {type: "text/csv;charset=utf-8"});
    saveAs(blob, `${fileName}.csv`);
}
function saveStudentCenteredCsv(students: OutputFinishedStudent[]) {
    // Cast it as output finished student to remove the choice number recieved data
    let text = unparse(students.map((student) =>{ return {name: student.name, assignedTo: student.assignedTo}}));
    text = text.replace("name", "Student Name");
    text = text.replace("assignedTo", "Assigned To");
   downloadCsv(text, "student-organized");
}
function saveActivityCenteredCsv(students: OutputFinishedStudent[]) {
    let activitiesMap:Map<string, string[]> = new Map();
    for (let i=0; i<students.length; i++) {
        let studArrOrUndefined = activitiesMap.get(students[i].assignedTo);
        if (!studArrOrUndefined) {
            activitiesMap.set(students[i].assignedTo, [students[i].name]);
        } else {
            let studs = studArrOrUndefined as string[];
            studs.push(students[i].name);
        }
    }
    let orderedActivities: string[] = [];
    let studentsArr:string[][] = [];
    activitiesMap.forEach((students, activity) => {
        orderedActivities.push(activity);
        const activityIndex = orderedActivities.length - 1;
        for (let s=0; s<students.length; s++) {
            let placed = false;
            for (let i=0; i<studentsArr.length; i++) {
                if (typeof studentsArr[i][activityIndex] == "undefined") {
                    studentsArr[i][activityIndex] = students[s];
                    placed = true;
                    break;
                }
            }
            if (!placed) {
                let newArr = [];
                newArr[activityIndex] = students[s];
                studentsArr.push(newArr);
            }
        }

    })
    let toUnparse = {
        "fields": orderedActivities,
        "data": studentsArr
    }
    downloadCsv(unparse(toUnparse), "activity-organized");
}
function saveAdvisorCenteredCsv(students: OutputFinishedStudent[]) {
    //Create a map of the crews, with advisor as key
    let crewMap:Map<string, OutputFinishedStudent[]> = new Map();
    for (let i=0; i<students.length; i++) {
        if (!crewMap.has(students[i].advisor)) {
            crewMap.set(students[i].advisor, []);
        }
        crewMap.get(students[i].advisor)!.push(students[i]);
    }
    let csvObject = {
        fields: new Array<string>(),
        data: new Array<string[]>()
    }
    crewMap.forEach((studArray, advisor) => {
        csvObject.fields.push(`${advisor} crew`, "");
        const NAMEHORIZONTAL = csvObject.fields.length -2;
        const ACTIVITYHORIZONTAL = csvObject.fields.length - 1;
        //y, x
        for (let s=0; s<studArray.length; s++) {
            if (csvObject.data.length < s+1) {
                csvObject.data.push([]);
            }
            if (csvObject.data[s].length-1 < ACTIVITYHORIZONTAL) {
                for (let z=csvObject.data[s].length; z<=ACTIVITYHORIZONTAL; z++) {
                    csvObject.data[s][z] = "";
                }
            }
            csvObject.data[s][NAMEHORIZONTAL] = studArray[s].name;
            csvObject.data[s][ACTIVITYHORIZONTAL] = studArray[s].assignedTo;
        }
    });
    downloadCsv(unparse(csvObject), "crew-organized");
}
function saveCrewWithGradeCsv(students: OutputFinishedStudent[]) {
    //Create a map of the crews, with advisor as key
    let crewMap:Map<string, OutputFinishedStudent[]> = new Map();
    for (let i=0; i<students.length; i++) {
        if (!crewMap.has(students[i].advisor)) {
            crewMap.set(students[i].advisor, []);
        }
        crewMap.get(students[i].advisor)!.push(students[i]);
    }
    let csvObject = {
        fields: new Array<string>(),
        data: new Array<string[]>()
    }
    crewMap.forEach((studArray, advisor) => {
        csvObject.fields.push(`${advisor} crew`, "", "");
        const NAMEHORIZONTAL = csvObject.fields.length -3;
        const GRADEHORIZONTAL = csvObject.fields.length -2;
        const ACTIVITYHORIZONTAL = csvObject.fields.length - 1;
        //y, x
        for (let s=0; s<studArray.length; s++) {
            if (csvObject.data.length < s+1) {
                csvObject.data.push([]);
            }
            if (csvObject.data[s].length-1 < ACTIVITYHORIZONTAL) {
                for (let z=csvObject.data[s].length; z<=ACTIVITYHORIZONTAL; z++) {
                    csvObject.data[s][z] = "";
                }
            }
            csvObject.data[s][NAMEHORIZONTAL] = studArray[s].name;
            csvObject.data[s][GRADEHORIZONTAL] = `${studArray[s].grade}`;
            csvObject.data[s][ACTIVITYHORIZONTAL] = studArray[s].assignedTo;
        }
    });
    downloadCsv(unparse(csvObject), "crew-organized-with-grade");
}
function saveGradeCenteredCsv(students: OutputFinishedStudent[]) {
    //Create a map of the crews, with advisor as key
    let crewMap:Map<number, OutputFinishedStudent[]> = new Map();
    for (let i=0; i<students.length; i++) {
        if (!crewMap.has(students[i].grade)) {
            crewMap.set(students[i].grade, []);
        }
        crewMap.get(students[i].grade)!.push(students[i]);
    }
    let csvObject = {
        fields: new Array<string>(),
        data: new Array<string[]>()
    }
    // In order to have the grades in order, make two arrays one of the grades and one of students
    // The index of each grade corresponds with the students
    let grades:number[] = [];
    for (let grade of crewMap.keys()) {
        grades.push(grade);
    }
    grades.sort((x, y) => x - y);
    let gradeStudents:OutputFinishedStudent[][] = [];
    for (let i=0; i<grades.length; i++) {
        gradeStudents.push(crewMap.get(grades[i])!);
    }

    for (let i=0; i<grades.length; i++) {
        let grade = grades[i];
        let studArray = gradeStudents[i];

        csvObject.fields.push(`${grade}`, "");
        const NAMEHORIZONTAL = csvObject.fields.length -2;
        const ACTIVITYHORIZONTAL = csvObject.fields.length - 1;
        //y, x
        for (let s=0; s<studArray.length; s++) {
            if (csvObject.data.length < s+1) {
                csvObject.data.push([]);
            }
            if (csvObject.data[s].length-1 < ACTIVITYHORIZONTAL) {
                for (let z=csvObject.data[s].length; z<=ACTIVITYHORIZONTAL; z++) {
                    csvObject.data[s][z] = "";
                }
            }
            csvObject.data[s][NAMEHORIZONTAL] = studArray[s].name;
            csvObject.data[s][ACTIVITYHORIZONTAL] = studArray[s].assignedTo;
        }
    }

    downloadCsv(unparse(csvObject), "grade-organized");
}
export type {OutputFinishedStudent};
export {finishedStudentsToOutputFinishedStudents, saveStudentCenteredCsv, saveActivityCenteredCsv, saveAdvisorCenteredCsv,saveCrewWithGradeCsv, saveGradeCenteredCsv};