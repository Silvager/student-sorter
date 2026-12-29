import { getCleanedName } from "./misc";
import { Student } from "./students";

let tempStudentsArray:Student[] = [];
// This is a list of student names and the date they submitted on
// It helps you know which one is newer or older
let namesAndDates = new Map<string, Date>();
function convertArrayStudentToObj(arrStud:Array<string>):Student | string | null {
  //This will return a student, an error with making the student, or null which means there
  // is already the same student created at a later time.
  //Set up the name
  if (arrStud[1] =="" || arrStud[2] == "") {
    return ("Someone's name is missing...? probably you uploaded the wrong csv file");
  }
  let firstName = getCleanedName(arrStud[1]);
  let lastName = getCleanedName(arrStud[2]);
  const name = firstName + " " + lastName;
  //Set up their grade
  const gradeOrNan = parseInt(arrStud[3]);
  if (Number.isNaN(gradeOrNan)) {
    return (`Student ${name}'s grade is not a number`);
  }
  let grade = gradeOrNan as number;
  //Set up the date/time submitted
  const dateSubmitted = new Date(arrStud[0]);
  if (isNaN(dateSubmitted.getTime())) {
    return (`It says that student ${name} submitted the form at a time that is NOT A TIME`);
  }
  // Check if theres already someone with the same name
  if (namesAndDates.has(name)) {
    const otherTime = namesAndDates.get(name)!.getTime();
    const thisTime = dateSubmitted.getTime();
    if (otherTime > thisTime) {
      // If the student you found submitted later than this one, just pass returning null
      console.log(`Passing ${name} submitted on ${dateSubmitted.getDate()}`);
      return null;
    } else {
      //If this student is more up-to-date, delete the other one
      console.log(`Deleting ${name} submitted on ${namesAndDates.get(name)!.getDate()}`);
      for (let i=0; i< tempStudentsArray.length; i++) {
        if (tempStudentsArray[i].name == name) {
          tempStudentsArray.splice(i, 1);
        }
      }
    }
  }
  namesAndDates.set(name, dateSubmitted);
  //Set up advisor
  let advisor = arrStud[4];
  //Set up choices
  let choices:Array<string> = [];
  for (let i=5; i< arrStud.length; i++) {
      if (arrStud[i] != "") {
          choices.push(arrStud[i]);
      }
  }
  return new Student(name, grade, advisor, choices);
}
const MESSEDUPMESSAGE = ["Your csv file is severely messed up"];
function getValidArrayOfStudentsOrErrors(unvalidatedData: any):Student[] | string[]  {
  if (!Array.isArray(unvalidatedData)) return MESSEDUPMESSAGE;
  if (!Array.isArray(unvalidatedData[0])) return MESSEDUPMESSAGE;
  if (unvalidatedData[0].length < 6) return MESSEDUPMESSAGE;
    let errors:string[] = [];
        for (let i=1; i<unvalidatedData.length; i++) {
            let studObjOrErrorOrNull = convertArrayStudentToObj(unvalidatedData[i]);
            if (typeof studObjOrErrorOrNull == "string") {
              errors.push(studObjOrErrorOrNull);
            } else if(studObjOrErrorOrNull == null) {
              continue;
            } else {
              tempStudentsArray.push(studObjOrErrorOrNull);
            }
        }
        if (errors.length > 0) {
          return errors;
        } else {
        return(tempStudentsArray);
        }}

export {getValidArrayOfStudentsOrErrors};