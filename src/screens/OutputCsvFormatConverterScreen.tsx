import { CsvUploader } from "../extraComponents/Uploader"
import { useEffect, useState } from "react";
import { OutputFinishedStudent, saveActivityCenteredCsv, saveAdvisorCenteredCsv, saveCrewWithGradeCsv, saveGradeCenteredCsv, saveStudentCenteredCsv } from "../help/csvSavers";
import { csvStringToObj } from "../help/misc";
import { activityOrganizedValidator, crewOrganizedValidator, crewOrganizedWithGradeValidator, gradeOrganizedValidator, studentOrganizedValidator } from "../help/converterValidators";
import "../styles/outputCsvFormatConverterScreenStyles.css";

interface OutputCsvFormatConverterScreenProps {
    onOk: ()=>void
}

export default function OutputCsvFormatConverterScreen({onOk}:OutputCsvFormatConverterScreenProps) {
    const [studentsArr, setStudentsArr] = useState<OutputFinishedStudent[]>([]);
    const [gradesAndCrews, setGradesAndCrews] = useState<Map<string, string[]>>(new Map());
    const [error, setError] = useState("");
    const [warning, setWarning] = useState("");
    // Load crews from localstorage
    useEffect(() => {
        // Will set stored crews- but if they are not there, it will give an error.
        let localStorageResponse = localStorage.getItem("gradesAndCrews");
        if (localStorageResponse != null) {
            let localStorageArray = JSON.parse(localStorageResponse);
            if (Array.isArray(localStorageArray)) {
                let crewsMapOrBroken = new Map<string, string[]>(localStorageArray);
                setGradesAndCrews(crewsMapOrBroken);
                return;
            }
        }
        setWarning("It appears you have not run the sort yet on this computer. This means that the program doesn't know who is in what crew or grade. The formatter will still work, but the crew-organized or grade-organized download will say everyone's advisor and grade is unknown. (Unless you upload a crew-oriented or grade-oriented file, but then there's no point to downloading one.)");
    }, []);
    function onUploadedData(data:string, fileName:string) {
        let uploadedObj = csvStringToObj(data);
        if (!Array.isArray(uploadedObj)) {
            setError("Your csv file is significantly messed up");
            return;
        }
        if (!Array.isArray(uploadedObj[0])) {
            return("Your csv file is significantly messed up");
        }
        // Will set the result to the default error.
        // It should be overrwitten later on with an array
        // but if it is not, the error will be shown.
        let result:string | OutputFinishedStudent[] = "Your file is not named correctly- it needs to start with \"student-organized\", \"activity-organized\", \"crew-organized\", \"crew-organized-with-grade\", or \"grade-organized\" so the program knows what to do with it";

        if (fileName.includes("activity-organized")) {
            result = activityOrganizedValidator(uploadedObj, gradesAndCrews);
        } else if (fileName.includes("student-organized")) {
            result = studentOrganizedValidator(uploadedObj, gradesAndCrews);
        }else if (fileName.startsWith("crew-organized-with-grade")) {
            result = crewOrganizedWithGradeValidator(uploadedObj);
        } else if (fileName.startsWith("crew-organized")) { // Must put crew-organized after crew-organized-with-grade
            result = crewOrganizedValidator(uploadedObj, gradesAndCrews);
            setWarning("");
        } else if (fileName.startsWith("grade-organized")) {
            result = gradeOrganizedValidator(uploadedObj, gradesAndCrews);
        } 
        if (typeof result == "string") {
            setError(result);
        } else if (Array.isArray(result)) {
            // Check if students with advisor "Unknown Advisor"
            let foundUnknownAdvisorStudent = false;
            for (let i=0; i<result.length; i++) {
                if (result[i].advisor == "Unknown Advisor") {
                    setWarning("The program does not know the advisor of one or more students. If you download a crew organized csv, they will be listen under \"Unknown Advisor\"");
                    foundUnknownAdvisorStudent = true;
                    break;
                }
            }
            // Check if students with grade -1
            let foundUnknownGradeStudent = false;
            for (let i=0; i<result.length; i++) {
                if (result[i].grade == -1) {
                    setWarning("The program does not know the grade of one or more students. If you download the grade organized csv or crew organized csv with grade, they will be listen under the grade -1");
                    foundUnknownGradeStudent = true;
                    break;
                }
            }
            if (foundUnknownGradeStudent == false && foundUnknownAdvisorStudent == false) {
                setWarning(()=>"");
            }

            setStudentsArr(result);
            
            if (error != "") {
                setError("");
            }
        }
    }
    return(
        <>
        <h1>Output CSV Format Converter</h1>
        <button onClick={onOk} className="backButton">Back</button>
        <p style={{marginTop: "1rem"}}>This will take in one of the output csv files, and let you download the data formatted in different ways.</p>
        <p style={{marginBottom: "1rem"}}>This may be useful if you run the sort, make manual changes, and then want your final data represented in different formats.</p>
        <CsvUploader labelMsg="Click here to upload the output csv" onUploadedData={onUploadedData} />
        {warning !="" ? <p className="formatterWarning">{warning}</p>:null}
        {error !="" ? <p className="outputFormatterProblems">{error}</p> : 
        studentsArr.length > 0 ? <>
            <div id="downloadsDiv">
            <h2>Download Reformatted CSV</h2>
            <button className="saveButton" onClick={()=>{saveActivityCenteredCsv(studentsArr)}}>CSV organized by activity</button>
            <button className="saveButton" onClick={()=>{saveStudentCenteredCsv(studentsArr)}}>CSV organized by student</button>
            <button className="saveButton" onClick={()=>{saveAdvisorCenteredCsv(studentsArr)}}>CSV organized by crew</button>
            <button className="saveButton" onClick={()=>{saveCrewWithGradeCsv(studentsArr)}}>CSV organized by crew with grade</button>
            <button className="saveButton" onClick={()=>{saveGradeCenteredCsv(studentsArr)}}>CSV organized by grade</button>
            </div>
        </> : null}
        </>
    )
}