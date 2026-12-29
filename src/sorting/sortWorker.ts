import { expose } from "comlink";
import { FinishedStudent, Student } from "../help/students";
import { shuffleArray, SortingOptions } from "../help/misc";
import { egalitarianOrderer, olderGradesPriorityOrderer, seniorPriorityOrderer } from "./orderers";

export interface WorkerApi {
    doSort: typeof doSort
}
const workerApi: WorkerApi = {
    doSort
}

interface ActivitySpec {
    maxStudents: number,
    currentStudents: number
}

async function doSort(students:Array<Student>, activitySizesMap:Map<string, number>, options:SortingOptions):Promise<FinishedStudent[]> {
    let finishedStudents:FinishedStudent[] = [];
    let activities:Map<string, ActivitySpec> = new Map();
    // This variable contains all people who are yet to be assigned
    // Mainly used so the main sort does not assign people
    // who were assigned by an override
    let unassignedStudents:Student[] = [...students];
    activitySizesMap.forEach((size:number, name:string) => {
        activities.set(name, {maxStudents: size, currentStudents: 0});
    });
    // Run overrides and assign students who apply
    for (let i=0; i< options.activityPriorityOverrides.length; i++) {
        const override = options.activityPriorityOverrides[i];
        if (!activities.has(override.activity)) {
            console.log("An activity override was passed to the sorter, who's activity doesnt exist");
            continue;
        }
        let firstChoicersUnordered:Student[] = [];
        for (let s=0; s<students.length; s++) {
            if (students[s].choices[0] == override.activity) {
                if (override.priority == "Seniors priority") {
                    if (students[s].grade == 12) {
                        firstChoicersUnordered.push(students[s]);
                    }
                } else {
                firstChoicersUnordered.push(students[s]);
                }
            }
        }
        let orderedFirstChoicers:Student[] = [];
        if (override.priority == "Egalitarian") {
            // Shuffle students and set ordered students to it
            orderedFirstChoicers = egalitarianOrderer(firstChoicersUnordered);
        } else if (override.priority == "Seniors priority") {
            // It just shuffles the array
            // Because if its senior priority, it will not have anyone one else in the first choice list
            orderedFirstChoicers = shuffleArray(firstChoicersUnordered);
        } else if (override.priority == "Older grades priority") {
            orderedFirstChoicers = olderGradesPriorityOrderer(firstChoicersUnordered);
        }

        let activity = activities.get(override.activity)!;
        for (let s=0; s<orderedFirstChoicers.length; s++) {
            if (activity.currentStudents < activity.maxStudents) {
                console.log(`${orderedFirstChoicers[s].name} has been added to ${override.activity} with override`);
                activity.currentStudents++;
                finishedStudents.push({
                    name: orderedFirstChoicers[s].name,
                    assignedTo: override.activity,
                    choiceNumberRecieved: 1,
                    advisor: orderedFirstChoicers[s].advisor,
                    grade: orderedFirstChoicers[s].grade,
                    firstChoiceActivity: override.activity
                });
                for (let z=0; z<unassignedStudents.length; z++) {
                    if (unassignedStudents[z].name == orderedFirstChoicers[s].name) {
                        unassignedStudents.splice(z, 1);
                        break;
                    }
                }
            } else {
                break;
            }
        }
    }
    //By this point, people in the overrides should have already been assigned to finish students
    // and removed from the unassigned students array
    let orderedStudents:Student[] = [];
    if (options.defaultPriority == "Egalitarian") {
        // Shuffle students and set ordered students to it
        orderedStudents = egalitarianOrderer(unassignedStudents);
    } else if (options.defaultPriority == "Seniors priority") {
        orderedStudents = seniorPriorityOrderer(unassignedStudents);
    } else if (options.defaultPriority == "Older grades priority") {
        orderedStudents = olderGradesPriorityOrderer(unassignedStudents);
    }

    

    for (let i=0; i<orderedStudents.length; i++) {
        const activity = getStudentActivity(orderedStudents[i], activities);
        // Increase the number of students in the activity
        let activityOrUndefined = activities.get(activity);
        if (activityOrUndefined) {
            let activitySpec = activityOrUndefined as ActivitySpec;
            activitySpec.currentStudents++;
        }
        // See which number choice they recieved, or -1 if they didn't
        let choiceNumberRecieved = -1;
        for (let c=0; c<orderedStudents[i].choices.length; c++) {
            if (activity == orderedStudents[i].choices[c]) {
                choiceNumberRecieved = c + 1;
                break;
            }
        }
        // Create a new FinishedStudent object and add it to the array
        finishedStudents.push({
            name: orderedStudents[i].name,
            assignedTo: activity,
            choiceNumberRecieved: choiceNumberRecieved,
            advisor: orderedStudents[i].advisor,
            grade: orderedStudents[i].grade,
            firstChoiceActivity: orderedStudents[i].choices[0]
        });
    }

    return finishedStudents;
}
function getStudentActivity(student:Student, activites: Map<string, ActivitySpec>):string {

    // Go through all the choices and try and see if its free
    for (let i=0; i<student.choices.length; i++) {
        let activitySpecOrUndefined = activites.get(student.choices[i]);
        if (activitySpecOrUndefined) {
            const activitySpec = activitySpecOrUndefined as ActivitySpec;
            if (activitySpec.currentStudents < activitySpec.maxStudents) {
                return(student.choices[i]);
            }
        }
    }
    // If they were unable to find a choice among the student's thing, return UNNASSIGNED
    return "UNASSIGNED";

}

expose(workerApi);