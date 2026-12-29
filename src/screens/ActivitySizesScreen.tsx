import { ReactNode, useState } from "react";
import "../styles/activitySizesScreenStyles.css"
interface LocalStorageOptionSize {
    name: string,
    value: string
}

interface ActivitySizeOptionProps {
    name:string,
    currentValue: string,
    changeStringActivitySizes: (name: string, newInput: string)=>void
}

function ActivitySizeOption({name, currentValue, changeStringActivitySizes}:ActivitySizeOptionProps) {
    function onInputChange(e:React.ChangeEvent<HTMLInputElement>) {
        let newInput = e.target.value;
        if (newInput == null || newInput == undefined) newInput = ""
        changeStringActivitySizes(name, newInput);
    }
    return (
        <li>
    <label htmlFor={`${name}SizeOption`}>{name}</label>
    <input type="number" name={`${name}SizeOption`} value={currentValue} onChange={onInputChange}></input>
    </li>
);
}
interface ActivitySizesScreenProps {
    activitiesRaw:Array<string>,
    onFinishSizes:(activitySizesMap: Map<string, number>)=>void,
    numberOfStudents: number
}
function ActivitySizesScreen({activitiesRaw, onFinishSizes, numberOfStudents}:ActivitySizesScreenProps) {
    const [stringActivitySizes, setStringActivitySizes] = useState<Map<string, string>>(new Map<string, string>);
    const [problems, setProblems] = useState<Array<string> | null>(null);
    const [totalSlots, setTotalSlots] = useState(0);
    // This will run when the component is loaded
    if (stringActivitySizes.size == 0) {
        let tempStringActivitySizes = new Map<string, string>();
        for (let i=0; i<activitiesRaw.length; i++) {
            tempStringActivitySizes.set(activitiesRaw[i], "");
        }
        let localStorageResponse = localStorage.getItem("activitySizes");
        if (localStorageResponse != null) {
            let storedSizes = JSON.parse(localStorageResponse);
            // Check if the object loaded is plausibly the right object
            // If not, discard
            if (!Array.isArray(storedSizes)) {
                console.log("faulty obj loaded from localstorage, discarding");
                return;
            }
            if (!(("name" in storedSizes[0]) && ("value" in storedSizes[0]))) {
                console.log("faulty obj loaded from localstorage, discarding");
                return;
            }
            storedSizes = storedSizes as Array<LocalStorageOptionSize>;
            for (let i=0; i<storedSizes.length; i++) {
                // If it loads a saved activity which is not in the activities raw list,
                // That means that that saved activity is no longer being used and should not be loaded
                if (!activitiesRaw.includes(storedSizes[i].name)) {
                    continue;
                }
                tempStringActivitySizes.set(storedSizes[i].name, storedSizes[i].value);
                let numSlots = Number(storedSizes[i].value);
                if (Number.isInteger(numSlots)) {
                    if (numSlots > 0) {
                        setTotalSlots((total) => total + numSlots);
                    }
                }
            }
        }
        setStringActivitySizes(tempStringActivitySizes);
    }
    function saveInfoToLocalStorage() {
        let arrayForLocalStorage:Array<LocalStorageOptionSize> = [];
        stringActivitySizes.forEach((value:string, key:string) => {
            arrayForLocalStorage.push({
                name: key,
                value: value
            });
        });
        console.log("Saving info to local storage");
        localStorage.setItem("activitySizes", JSON.stringify(arrayForLocalStorage));
        console.log(localStorage.getItem("activitySizes"));
    }

    function changeStringActivitySizes(name:string, newInput:string) {
        // If the new input is a number, change the amount of slots
        // by newNumber - oldNumber
        let sizeChangeAmount = 0;
        let newNum = Number(newInput);
        if (Number.isInteger(newNum)) {
            if (newNum > 0) {
                sizeChangeAmount += newNum;
            }
        }
        let oldActivitySize = Number(stringActivitySizes.get(name));
        if (Number.isInteger(oldActivitySize)) {
            if (oldActivitySize > 0) {
                sizeChangeAmount -= oldActivitySize;
            }
        }
        if (sizeChangeAmount != 0) {
            setTotalSlots(totalSlots + sizeChangeAmount);
        }
        // Update the string map
        let tempMap = new Map<string, string>(stringActivitySizes);
        tempMap.set(name, newInput);
        setStringActivitySizes(tempMap);
    }
    function getSizesTsx() {
        return (
            <ul id="activitySizesList">
            {activitiesRaw.map((actName:string) => 
                <ActivitySizeOption key={actName} name={actName} changeStringActivitySizes={changeStringActivitySizes} currentValue={stringActivitySizes.get(actName)!} />
            )}
            </ul>
        );
    }
    function onDoneButtonClicked() {
        saveInfoToLocalStorage();
        let problems:Array<string> = [];
        if (numberOfStudents > totalSlots) {
            problems.push("There are more students than total activity slots");
        }
        stringActivitySizes.forEach((value:string, key:string) => {
            if (value == null || value == undefined || value == "" || isNaN(Number(value))) {
                problems.push(`${key} doesn't have a number`);
            } else if (Number(value) < 0) {
                problems.push(`${key} has a negative number of students...`);
            } else if (Math.round(Number(value)) != Number(value)) {
                problems.push(`${key} is set to a max size of ${value}, and we don't want to chop up any students!`);
            }
        });
        if (problems.length > 0) {
            setProblems(problems);
            return;
        } else if (problems != null) {
            setProblems(null);
        }
        let finalSizesMap:Map<string, number> = new Map();
        stringActivitySizes.forEach((value:string, key:string) => {
            finalSizesMap.set(key, Number(value));
        });
        onFinishSizes(finalSizesMap);
    }

    function getProblemsTsX():ReactNode {
        return (
            <>
            <p style={{color: "red"}}>Please fix these problems before moving on:</p>
            <ul>
                {problems?.map((problem:string) => <li key={problem}>{problem}</li>)}
            </ul>
            </>
        );
    }
    return (
        <>
        <h1>Please specify the max students in each intensive/trib/club</h1>
        <h2>If you want to disable an activity, set its max size to 0</h2>
        <p>There are {numberOfStudents} total students and currently {totalSlots} total slots. We recommend you have significantly more slots than students.</p>
        <label htmlFor="saveActivitySizes">Click to save the sizes of the activities even if you quit the tab</label>
        <button name="saveActivitySizes" onClick={saveInfoToLocalStorage}>Save Activity Sizes</button>
        {getSizesTsx()}
        {(problems != null) ? getProblemsTsX() : null}
        <button onClick={onDoneButtonClicked} className="navigatorButton">Done</button>
        </>
    );

}
export {ActivitySizesScreen};