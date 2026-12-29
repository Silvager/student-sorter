import { parse } from "papaparse";

type PriorityType = "Older grades priority" | "Seniors priority" | "Egalitarian";
const allPriorityTypes = ["Egalitarian", "Seniors priority", "Older grades priority"];
interface ActivityOverride {
    activity: string,
    priority: PriorityType
}
interface SortingOptions {
    defaultPriority: PriorityType,
    activityPriorityOverrides: Array<ActivityOverride>
}
function getDefaultSortingOptions():SortingOptions {
    return {
        defaultPriority: "Egalitarian",
        activityPriorityOverrides: []
    }
}

function removeDuplicatesFromArray<ArrType>(arr:ArrType[]):ArrType[] {
    let newArray = [...new Set(arr)];
    return newArray;
}
function shuffleArray<ArrType>(arr:ArrType[]):ArrType[] {
    //https://www.freecodecamp.org/news/how-to-shuffle-an-array-of-items-using-javascript-or-typescript/
    let newArr = [...arr];
    for (let i = arr.length-1; i>0; i--) {
        const swapIndex = Math.floor(Math.random() * (i+1));
        const tempI = newArr[i];
        newArr[i] = newArr[swapIndex];
        newArr[swapIndex] = tempI;
    }
    return newArr;
}
function csvStringToObj(csvString:string):any {
    let parseObj = parse(csvString).data as any;
    return parseObj;
}
// This is the characters in a name that there should be capitalizing after
const charsToCapitalizeAfter = ["-", " "];
function getCleanedName(name:string):string {
    let lowerName = name.toLowerCase();
    // People often put a space after their name. Delete if so
    if (lowerName.endsWith(" ")) lowerName = lowerName.slice(0, lowerName.length-1);
    let firstLetter = lowerName[0];
    firstLetter = firstLetter.toUpperCase();
    let gooderName = firstLetter + lowerName.substring(1);
    // Try and properly capitalize people's hyphonated last names, and where they have two names
    for (const char of charsToCapitalizeAfter) {
        if (gooderName.includes(char)) {
            let charIndex = gooderName.indexOf(char);
            let capitalizedSecondNameLetter = gooderName.charAt(charIndex+1).toUpperCase();
            gooderName = gooderName.slice(0, charIndex+1)+capitalizedSecondNameLetter+gooderName.slice(charIndex+2, gooderName.length);
        }

    }
    return(gooderName);
}

interface SortingStats {
    percentWhoGotFirstChoice: number,
    percentWhoGotSecondChoice: number,
    percentWhoGotThirdChoice: number,
    activityStats: Map<string, ActivityStat>
}
interface ActivityStat {
    numStudentsWhoWantedFirstChoice: number,
    numStudentsAssigned: number
    percentFirstChoicers: number,
    percentSecondChoicers: number,
    percentThirdChoiers: number
}

export {removeDuplicatesFromArray, getDefaultSortingOptions, allPriorityTypes, shuffleArray, csvStringToObj, getCleanedName }
export type {SortingOptions, ActivityOverride, PriorityType as FavoritismType, SortingStats, ActivityStat};