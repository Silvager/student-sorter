import {expect, test} from "vitest";
import { getSortingStats } from "../help/stats";
import { FinishedStudent } from "../help/students";
import { ActivityStat, SortingStats } from "../help/misc";

const input: FinishedStudent[] = [
    {name: "Ferris Bueler",
    advisor: "Himself",
    assignedTo: "gyatt",
    choiceNumberRecieved: 2,
    grade: 12,
    firstChoiceActivity: "Being the king"
    }
];
const expOutputActivityStatsMap = new Map<string, ActivityStat>([[
    "gyatt", {
        numStudentsWhoWantedFirstChoice: 0,
        numStudentsAssigned: 1,
        percentFirstChoicers: 0,
        percentSecondChoicers: 100,
        percentThirdChoiers: 0
    }
], [
    "Being the king", {
        numStudentsWhoWantedFirstChoice: 1,
        numStudentsAssigned: 0,
        percentFirstChoicers: 0,
        percentSecondChoicers: 0,
        percentThirdChoiers: 0
    }
]]);
const expectedOutput:SortingStats = {
    percentWhoGotFirstChoice: 0,
    percentWhoGotSecondChoice: 100,
    percentWhoGotThirdChoice: 0,
    activityStats: expOutputActivityStatsMap
}
test("Get sorting stats function", () => {
    expect(getSortingStats(input)).toStrictEqual(expectedOutput);
});