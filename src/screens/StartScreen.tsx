import { useState } from "react";
import { csvStringToObj, removeDuplicatesFromArray } from "../help/misc";
import { Student } from "../help/students";
import { CsvUploader } from "../extraComponents/Uploader";
import { getValidArrayOfStudentsOrErrors } from "../help/validator";
import "../styles/startScreenStyles.css";

function saveStudentGradesAndCrewsToLocalStorage(students: Student[]) {
    // It is organized by student, then each student has an array with grade then advisor
    let studentsMap:Map<string, string[]> = new Map();
    for (let i=0; i<students.length; i++) {
        studentsMap.set(students[i].name, [students[i].grade+"", students[i].advisor]);
    }
    localStorage.setItem("gradesAndCrews", JSON.stringify(Array.from(studentsMap.entries())));
}

interface ProblemsSectionProps {
    problems: string[]
}
function ProblemsSection({problems}:ProblemsSectionProps) {
    return(<div id="startProblemsDiv">
        <h2>There are problems with your csv file... Fix them before moving on.</h2>
        <ul>{problems.map((text, index) => <li key={index}>{text}</li>)}</ul>
    </div>);
}
interface StartScreenProps {
    onComputedData: (studArr:Array<Student>, actArr:Array<string>)=>void,
    onInfoScreen: ()=>void,
    onInstructionsScreen: ()=>void,
    onOutputCsvFormatterScreen: ()=>void
}
function StartScreen({onComputedData, onInfoScreen, onInstructionsScreen, onOutputCsvFormatterScreen}:StartScreenProps) {
    const [problems, setProblems] = useState<string[]>([]);
    function onUploadedData(data:any) {
        let unvalidatedData = csvStringToObj(data);
        let studentsOrErrors = getValidArrayOfStudentsOrErrors(unvalidatedData);
        // If this is true, it means theres PROBLEMS with the csv
        if (typeof studentsOrErrors[0] == "string") {
            let problemsArray:string[] = [];
            for (let i=0; i<studentsOrErrors.length; i++) {
                problemsArray.push(studentsOrErrors[i] as string);
            }
            setProblems(problemsArray);
            return;
        }
        let studentsArray:Student[] = studentsOrErrors as Student[];
        saveStudentGradesAndCrewsToLocalStorage(studentsArray);
    
        let activitiesArray = [];
        for (let i=0; i<studentsArray.length; i++) {
            for (let x=0; x<studentsArray[i].choices.length; x++) {
                activitiesArray.push(studentsArray[i].choices[x]);
            }
        }
        activitiesArray = removeDuplicatesFromArray(activitiesArray);
        
        onComputedData(studentsArray, activitiesArray);
      }
    return (
    <div id="startScreenDiv">
    <h1>Welcome to the Student Sorter!!!!!!!!!!</h1>
    <CsvUploader labelMsg="Click here to upload the CSV file from google forms" onUploadedData={onUploadedData}/>
    {problems.length > 0 ? <ProblemsSection problems={problems}/> : null}
    <hr />
    <button onClick={onInfoScreen}>Info/Tips</button>
    <button onClick={onInstructionsScreen}>Detailed instructions</button>
    <button onClick={onOutputCsvFormatterScreen}>Go to Output CSV Formatter</button>
    <p style={{marginTop: "1rem"}}><a href="https://github.com/Silvager/student-sorter">Source Code</a></p>
    </div>
    );
}
export { StartScreen };
export type { StartScreenProps as startScreenProps };
