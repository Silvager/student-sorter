import { ChangeEvent, ReactNode, useEffect } from "react";
import { allPriorityTypes, type FavoritismType, type SortingOptions } from "../help/misc";
import "../styles/optionScreenStyles.css";

interface FavoritismChoiceOptionProps {
    title: string,
    selected: FavoritismType,
    onChangeOption: (newChoice: FavoritismType)=>void,
}
function FavoritismChoiceOption({title, selected, onChangeOption}:FavoritismChoiceOptionProps) {
    return (
    <div key={title}>
    <label htmlFor={`${title}options`}>{title}</label>
    <select value={selected} name={`${title}options`} onChange={(e:ChangeEvent<HTMLSelectElement>) =>{console.log("change");onChangeOption(e.target.value as FavoritismType)}}>
        {allPriorityTypes.map((choice:string) => 
            <option key={choice}>{choice}</option>)}
    </select>
    </div>);
}
interface ActivityPriorityOverrideProps {
    activity: string,
    choice: FavoritismType,
    onChangeActivityName: (oldActivity: string, newActivity: string) => void,
    onChangeChoice: (activityName: string, newChoice: FavoritismType) => void,
    onDelete: (activityName: string) => void,
    availableActivityNames: string[]
}
function ActivityPriorityOverride({activity, choice, onChangeActivityName, onChangeChoice, onDelete, availableActivityNames}:ActivityPriorityOverrideProps) {
    function onChangeChoiceOption(newOp: FavoritismType) {
        onChangeChoice(activity, newOp);
    }
    function onChangeActivity(newActivity: string) {
        onChangeActivityName(activity, newActivity);
    }
    function onDeleteActivity() {
        onDelete(activity);
    }
    return (
        <div className="activityPriorityOverrideOption">
            <label htmlFor={`${activity}overrideoptions`}>Activity name</label>
            <select value={activity} name={`${activity}overrideoptions`} onChange={(e:ChangeEvent<HTMLSelectElement>) =>{onChangeActivity(e.target.value)}}>
            {availableActivityNames.map((choice:string) => 
                <option key={choice}>{choice}</option>)}
            </select>
            <FavoritismChoiceOption title="Priority Override" selected={choice} onChangeOption={onChangeChoiceOption} />
            <button onClick={onDeleteActivity}>Delete activity override</button>
        </div>
    )
}
interface OptionsScreenProps {
    onComplete: (finalOptions: SortingOptions) =>void,
    sortingOptions: SortingOptions,
    setSortingOptions: React.Dispatch<React.SetStateAction<SortingOptions>>,
    activityNames: string[]
}
export default function OptionsScreen({onComplete, sortingOptions, setSortingOptions, activityNames}:OptionsScreenProps) {
    // This effect loads options from local storage
    // if there are any saved
    useEffect(() => {
        let localStorageResponse = localStorage.getItem("sortingOptions");
        if (localStorageResponse != null) {
            console.log("loading from local storage");
            let response = JSON.parse(localStorageResponse);
            // Next, check that what it loaded is feasibly a valid object
            if ("defaultPriority" in response) {
                if (typeof response["defaultPriority"] == "string") {
                    if ("activityPriorityOverrides" in response) {
                        if (Array.isArray(response.activityPriorityOverrides)) {
                            let loadedOptions = JSON.parse(localStorageResponse) as SortingOptions;
                            for (let i=0; i<loadedOptions.activityPriorityOverrides.length; i++) {
                                if (!activityNames.includes(loadedOptions.activityPriorityOverrides[i].activity)) {
                                    console.log("out of date local storage options, discarding.");
                                return;
                                }
                            }
                            setSortingOptions(JSON.parse(localStorageResponse) as SortingOptions);
                            return;
                        }
                    }
                }
            }
            console.log("Loaded faulty obj from local storage, discarding");
        }
    }, [setSortingOptions]);
    function onFinishedSettingOptions() {
        localStorage.setItem("sortingOptions", JSON.stringify(sortingOptions));
        console.log("saving to local storage");
        console.log(sortingOptions);
        onComplete(sortingOptions);
    }
    function onChangeDefaultPriority(newChoice: FavoritismType) {
        console.log(`New choice ${newChoice}`)
        setSortingOptions({
            ...sortingOptions,
            defaultPriority: newChoice
        });
    }
    function addNewActivityPriorityOverride() {
        let defaultActivityName = "";
        let indexTrying = 0;
        // Set the default activity name for the new override as one which doesn't yet have an override
        const setOfOverrides = new Set<string>();
        for (let i=0; i<sortingOptions.activityPriorityOverrides.length; i++) {
            setOfOverrides.add(sortingOptions.activityPriorityOverrides[i].activity);
        }
        while (defaultActivityName == "") {
            if (indexTrying > activityNames.length - 1) return;
            if (setOfOverrides.has(activityNames[indexTrying])) {
                indexTrying++;
            } else {
                defaultActivityName = activityNames[indexTrying];
            }
        }
        setSortingOptions({
            defaultPriority: sortingOptions.defaultPriority,
            activityPriorityOverrides: [...sortingOptions.activityPriorityOverrides, {activity: defaultActivityName, priority: "Seniors priority"}]
        });
    }
    function onChangeCustomPriorityChoice(activityName: string, newChoice: FavoritismType) {
        const newOverrideArray = sortingOptions.activityPriorityOverrides.map((override) => {
            if (override.activity == activityName) {
                return({
                    activity: activityName,
                    priority: newChoice
            });
            } else {
                return override
            }
        });
        setSortingOptions({
            defaultPriority: sortingOptions.defaultPriority,
            activityPriorityOverrides: newOverrideArray
        });

    }
    function onChangeCustomPriorityActivity(oldActivity: string, newActivity: string) {
        const newOverrideArray = sortingOptions.activityPriorityOverrides.map((override) => {
            if (override.activity == oldActivity) {
                return({
                    activity: newActivity,
                    priority: override.priority
            });
            } else {
                return override
            }
        });
        setSortingOptions({
            defaultPriority: sortingOptions.defaultPriority,
            activityPriorityOverrides: newOverrideArray
        });
    }
    function onDeleteCustomPriorityOverride(activityName: string) {
        setSortingOptions({
            defaultPriority: sortingOptions.defaultPriority,
            activityPriorityOverrides: sortingOptions.activityPriorityOverrides.filter(override => override.activity != activityName)
        });
    }
    function getAvailableActivityNames(activityName:string):string[] {
        return activityNames.filter(name => {
            if (name == activityName) return true;
            for (let i=0; i<sortingOptions.activityPriorityOverrides.length; i++) {
                if (name == sortingOptions.activityPriorityOverrides[i].activity) {
                    return false;
                }
            }
            return true;
        })
    }
    function getCustomPrioritiesTsx():ReactNode {
        let overrides:ReactNode[] = [];
        for (let i=0; i<sortingOptions.activityPriorityOverrides.length; i++) {
            const override = sortingOptions.activityPriorityOverrides[i];
            overrides.push(<ActivityPriorityOverride key={override.activity} activity={override.activity} choice={override.priority}
                onChangeActivityName={onChangeCustomPriorityActivity}
                onChangeChoice={onChangeCustomPriorityChoice}
                onDelete={onDeleteCustomPriorityOverride}
                availableActivityNames={getAvailableActivityNames(override.activity)}/>);

        }
        return overrides
    }
    return (
        <div id="optionScreenDiv">
            <h1>Please select options for sorting.</h1>
            <FavoritismChoiceOption title="Default Sorting Priority" selected={sortingOptions.defaultPriority} onChangeOption={onChangeDefaultPriority} />
            <hr />
            <button onClick={addNewActivityPriorityOverride} id="optionScreenAddNewOverrideButton">Add new activity priority override</button>
            {getCustomPrioritiesTsx()}
        <button onClick={onFinishedSettingOptions} id="optionScreenDoneButton">Done</button>
        </div>
    )
}
