import type { ActivityStat, SortingStats } from "./misc";
import type { FinishedStudent } from "./students";
import html2canvas from "html2canvas";
import {saveAs} from "file-saver";

interface InProgressActivityStat {
    numStudentsWhoWantedFirstChoice: number,
    totalAssigned: number
    firstChoicers: number,
    secondChoicers: number,
    thirdChoicers: number,
}

function downloadStatsDiv(div: HTMLDivElement | null) {
    if (div == null) return;
    html2canvas(div).then((canvas) => {
        canvas.toBlob((blob) => {
            if (blob != null) {
            saveAs(blob, "stats.jpeg");
            }
        }, "image/jpeg", 0.9);
    })
}
function getBlankInProgressActivityStat():InProgressActivityStat {
    return (
        {numStudentsWhoWantedFirstChoice: 0,
            totalAssigned: 0,
            firstChoicers: 0,
            secondChoicers: 0,
            thirdChoicers: 0
        }
    )
}
function getSortingStats(students: FinishedStudent[]):SortingStats {
    const totalStudents = students.length;
    let howManyGotFirstChoice = 0;
    let howManyGotSecondChoice = 0;
    let howManyGotThirdChoice = 0;
    let inProgressActivityStats = new Map<string, InProgressActivityStat>();
    for (let i=0; i<students.length; i++) {
        switch (students[i].choiceNumberRecieved) {
            case 1:
                howManyGotFirstChoice++;
                break;
            case 2:
                howManyGotSecondChoice++;
                break;
            case 3:
                howManyGotThirdChoice++;
                break;
        }
        // If that activity is not in the database yet, add it
        if (!inProgressActivityStats.has(students[i].assignedTo)) {
            inProgressActivityStats.set(students[i].assignedTo, getBlankInProgressActivityStat());
        }
        // Update data for the activity they are in
        let inProgStat = inProgressActivityStats.get(students[i].assignedTo)!;
        inProgStat.totalAssigned++;
        switch (students[i].choiceNumberRecieved) {
            case 1:
                inProgStat.firstChoicers++;
                break;
            case 2:
                inProgStat.secondChoicers++;
                break;
            case 3:
                inProgStat.thirdChoicers++;
                break;
        }
        // Update info for the one they wanted as first choice (whether or not they got it)
        if (!inProgressActivityStats.has(students[i].firstChoiceActivity)) {
            inProgressActivityStats.set(students[i].firstChoiceActivity, getBlankInProgressActivityStat());
        }
        let firstChoiceStatInProg = inProgressActivityStats.get(students[i].firstChoiceActivity)!;
        firstChoiceStatInProg.numStudentsWhoWantedFirstChoice++;
    }
    let finalActivityStats = new Map<string, ActivityStat>();
    inProgressActivityStats.forEach((inProgStat, activity) => {
        let finalActivityStat = {
            numStudentsWhoWantedFirstChoice: inProgStat.numStudentsWhoWantedFirstChoice,
            numStudentsAssigned: inProgStat.totalAssigned,
            percentFirstChoicers: (inProgStat.firstChoicers / inProgStat.totalAssigned) * 100,
            percentSecondChoicers: (inProgStat.secondChoicers / inProgStat.totalAssigned) * 100,
            percentThirdChoiers: (inProgStat.thirdChoicers / inProgStat.totalAssigned) * 100
        };
        // Basically, there is an edge case where nobody is assigned to the activity
        // and then it will be doing a divide by 0 and return NaN
        // Which can screw up other things, but in this case the logical result is 0
        // And so it just checks if it's nan and if so makes it 0
        if (Number.isNaN(finalActivityStat.percentFirstChoicers)) finalActivityStat.percentFirstChoicers = 0;
        if (Number.isNaN(finalActivityStat.percentSecondChoicers)) finalActivityStat.percentSecondChoicers = 0;
        if (Number.isNaN(finalActivityStat.percentThirdChoiers)) finalActivityStat.percentThirdChoiers = 0;
        finalActivityStats.set(activity, finalActivityStat);
    });
    // All the requesite info is calculated, now just send it back
    const sortingStats:SortingStats = {
        percentWhoGotFirstChoice: (howManyGotFirstChoice / totalStudents) * 100,
        percentWhoGotSecondChoice: (howManyGotSecondChoice / totalStudents) * 100,
        percentWhoGotThirdChoice: (howManyGotThirdChoice / totalStudents) * 100,
        activityStats: finalActivityStats

    }
    return sortingStats;
}
export {getSortingStats, downloadStatsDiv};