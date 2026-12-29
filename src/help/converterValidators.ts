import { OutputFinishedStudent } from "./csvSavers";

function getStudentAdvisorOrError(studentName:string, gradesAndCrews: Map<string, string[]>):string | null {
    return(gradesAndCrews.has(studentName) ? gradesAndCrews.get(studentName)![1] : null);
}
function getStudentGradeOrMinusOne(studentName:string, gradesAndCrews: Map<string, string[]>):number {
    return(gradesAndCrews.has(studentName) ? Number.parseInt(gradesAndCrews.get(studentName)![0]) : -1);
}

function studentOrganizedValidator(uploadedObj:Array<any>, gradesAndCrews:Map<string, string[]>):string | OutputFinishedStudent[] {
    let tempStudents:OutputFinishedStudent[] = [];
    for (let i=1; i<uploadedObj.length; i++) {
        if (!Array.isArray(uploadedObj[i])) {
            return("Your csv file is significantly messed up");
        }
        if (uploadedObj[i].length != 2) {
            return("Your csv file is somewhat messed up.");
        }
        let name = uploadedObj[i][0];
        let assignedTo = uploadedObj[i][1];
        let advisor = ""
        let advisorOrNull = getStudentAdvisorOrError(name, gradesAndCrews);
        if (advisorOrNull == null) {
            advisor = "Unknown Advisor"
        } else {
            advisor = advisorOrNull;
        }
        let grade = getStudentGradeOrMinusOne(name, gradesAndCrews);

        tempStudents.push({name: name, assignedTo: assignedTo, advisor: advisor, grade: grade});
    }
    return(tempStudents);
}

function activityOrganizedValidator(uploadedObj:Array<any>, gradesAndCrews:Map<string, string[]>):string | OutputFinishedStudent[] {
    let tempStudents:OutputFinishedStudent[] = [];
    for (let activityIndex=0; activityIndex<uploadedObj[0].length; activityIndex++) {
        const activity = uploadedObj[0][activityIndex];
        let addedAllStudents = false;
        let studIndex = 1;
        while (!addedAllStudents) {
            if (studIndex > uploadedObj.length-1) {
                addedAllStudents = true;
                break;
            }
            if (uploadedObj[studIndex].length < activityIndex) {
                addedAllStudents = true;
                break;
            }
            if (uploadedObj[studIndex][activityIndex] == "") {
                addedAllStudents = true;
                break;
            }
            let name = uploadedObj[studIndex][activityIndex];
            let advisor = "";
            let advisorOrNull = getStudentAdvisorOrError(name, gradesAndCrews);
            if (advisorOrNull == null) {
                advisor = "Unknown Advisor"
            } else {
                advisor = advisorOrNull;
            }
            let grade = getStudentGradeOrMinusOne(name, gradesAndCrews);
            tempStudents.push({name: name, advisor: advisor, assignedTo: activity, grade: grade});
            studIndex++;
        }
    }
    return (tempStudents);
}
function crewOrganizedValidator(uploadedObj:Array<any>, gradesAndCrews:Map<string, string[]>):string | OutputFinishedStudent[] {
    let tempStudents:OutputFinishedStudent[] = [];
    for (let row = 1; row < uploadedObj.length; row++) {
        for (let col=0; col < uploadedObj[row].length-1; col+=2) {
            let name = uploadedObj[row][col];
            // Sometimes there are blank spaces and students in only some of the row
            if (name == "") continue;
            let assignedTo = uploadedObj[row][col+1];
            let advisor = uploadedObj[0][col] as string;
            if (advisor.endsWith(" crew")) {
                advisor = advisor.substring(0, advisor.length-5);
            }
            let grade = getStudentGradeOrMinusOne(name, gradesAndCrews);
            tempStudents.push({name: name, assignedTo: assignedTo, advisor: advisor, grade: grade});
        }
    }
    return(tempStudents);
}
function crewOrganizedWithGradeValidator(uploadedObj:Array<any>):string | OutputFinishedStudent[] {
    let tempStudents:OutputFinishedStudent[] = [];
    for (let row = 1; row < uploadedObj.length; row++) {
        for (let col=0; col < uploadedObj[row].length-1; col+=3) {
            let name = uploadedObj[row][col];
            // Sometimes there are blank spaces and students in only some of the row
            if (name == "") continue;
            let assignedTo = uploadedObj[row][col+2];
            let advisor = uploadedObj[0][col] as string;
            if (advisor.endsWith(" crew")) {
                advisor = advisor.substring(0, advisor.length-5);
            }
            
            let grade = Number.parseInt(uploadedObj[row][col+1]);
            if (Number.isNaN(grade)) grade = -1;
            tempStudents.push({name: name, assignedTo: assignedTo, advisor: advisor, grade: grade});
        }
    }
    return(tempStudents);
}
function gradeOrganizedValidator(uploadedObj:Array<any>, gradesAndCrews:Map<string, string[]>):string | OutputFinishedStudent[] {
    let tempStudents:OutputFinishedStudent[] = [];
    for (let row = 1; row < uploadedObj.length; row++) {
        for (let col=0; col < uploadedObj[row].length-1; col+=2) {
            let name = uploadedObj[row][col];
            // Sometimes there are blank spaces and students in only some of the row
            if (name == "") continue;
            let assignedTo = uploadedObj[row][col+1];
            let grade = Number.parseInt(uploadedObj[0][col]);
            let advisor = "";
            let advisorOrNull = getStudentAdvisorOrError(name, gradesAndCrews);
            if (advisorOrNull == null) {
                advisor = "Unknown Advisor"
            } else {
                advisor = advisorOrNull;
            }
            tempStudents.push({name: name, assignedTo: assignedTo, advisor: advisor, grade: grade});
        }
    }
    return(tempStudents);
}

export {studentOrganizedValidator, activityOrganizedValidator, crewOrganizedValidator, crewOrganizedWithGradeValidator, gradeOrganizedValidator};