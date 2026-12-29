import { FinishedStudent } from "../help/students";
import type { ActivityStat, SortingOptions, SortingStats } from "../help/misc";
import { ReactNode, useMemo, useRef } from "react";
import "../styles/resultsScreenStyles.css";
import { getSortingStats } from "../help/stats";
import { PieChart } from "@mui/x-charts";
import { downloadStatsDiv } from "../help/stats";
import { finishedStudentsToOutputFinishedStudents, saveActivityCenteredCsv, saveAdvisorCenteredCsv, saveCrewWithGradeCsv, saveGradeCenteredCsv, saveStudentCenteredCsv } from "../help/csvSavers";

function getActivityStatsTsx(activityStats:Map<string, ActivityStat>, unassignedStudents: string[] | null):ReactNode {
    let statsTsx:ReactNode[] = [];
    activityStats.forEach((stat, name) => {
        // Dont put unassigned into pi chart, it will add at bottom
        if (name == "UNASSIGNED") return;
        statsTsx.push(<div className="activityStat" key={name}>
            <h2>{name}</h2>
            <h3>{stat.numStudentsWhoWantedFirstChoice} students put this as their first choice</h3>
            <p>{stat.numStudentsAssigned} students were assigned to this</p>
            <PieChart 
            series={[
                {
                  data: [
                    { id: 0, value: stat.percentFirstChoicers, label: '% first choicers', color: "green" },
                    { id: 1, value: stat.percentSecondChoicers, label: '% second choicers', color: "yellow" },
                    { id: 2, value: stat.percentThirdChoiers, label: '% third choicers', color: "orange" },
                  ],
                },
              ]}
              width={470}
              height={200}
             />
        </div>)
    });
    // list unassigned students in their own div :)
    if (unassignedStudents != null) {
        if (unassignedStudents.length > 0) {
            statsTsx.push(<div className="activityStat" key="unassignedStudentsDiv">
                <h2>Unassigned Students</h2>
                <ul>
                    {unassignedStudents.map((name) => <li key={name}>{name}</li>)}
                </ul>
            </div>)
        }
    }
    return(<div id="activityStatsFlexboxDiv">{statsTsx}</div>)
}
interface ResultsScreenProps {
    students: FinishedStudent[],
    options: SortingOptions,
    backToStart: ()=>void
}
export default function ResultsScreen({students, backToStart}:ResultsScreenProps) {
    const statsDivRef = useRef(null);
    //This memo will count the number of unassigned students
    const unassignedStudents = useMemo<string[]>(() => {
        let studs:string[] = [];
        for (let i=0; i<students.length; i++) {
            if (students[i].choiceNumberRecieved == -1) {
                studs.push(students[i].name);
            }
        }
        return studs;
    }, [students]);
    const stats = useMemo<SortingStats>(() => {return getSortingStats(students)}, [students]);
    const activityStatsTsx = useMemo<ReactNode>(()=>getActivityStatsTsx(stats.activityStats, unassignedStudents), [stats.activityStats, unassignedStudents]);
    return (
        <>
        <h1>Sort Complete!</h1>
        {unassignedStudents.length >0 ? <div id="unassignedStudentsMessage"><p>{unassignedStudents.length} students did not recieve any of their choices.</p>
        <p>Consiter changing the sorting parameters, running the sort again, or assigning these students manually.</p></div> : null}
        <div id="downloadsDiv">
            <h2>Downloads</h2>
            <button className="saveButton" onClick={()=>{saveActivityCenteredCsv(finishedStudentsToOutputFinishedStudents(students))}}>CSV organized by activity</button>
            <button className="saveButton" onClick={()=>{saveStudentCenteredCsv(finishedStudentsToOutputFinishedStudents(students))}}>CSV organized by student</button>
            <button className="saveButton" onClick={()=>{saveAdvisorCenteredCsv(finishedStudentsToOutputFinishedStudents(students))}}>CSV organized by crew</button>
            <button className="saveButton" onClick={()=>{saveCrewWithGradeCsv(finishedStudentsToOutputFinishedStudents(students))}}>CSV organized by crew with grade</button>
            <button className="saveButton" onClick={()=>{saveGradeCenteredCsv(finishedStudentsToOutputFinishedStudents(students))}}>CSV organized by grade</button>
            <button className="saveButton" onClick={() => {downloadStatsDiv(statsDivRef.current)}}>Stats</button>
        </div>
        <button className="navigatorButton" onClick={()=> {if (confirm("Are you sure you want to go to the start screen? The results will be lost"))backToStart()}}>Back to start screen</button>
        <div id="statsDiv" ref={statsDivRef}>
            <h1>Stats</h1>
            <ul>
                <li>{stats.percentWhoGotFirstChoice.toFixed(2)}% of students got their first choice</li>
                <li>{stats.percentWhoGotSecondChoice.toFixed(2)}% of students got their second choice</li>
                <li>{stats.percentWhoGotThirdChoice.toFixed(2)}% of students got their third choice</li>
                <li>{((unassignedStudents.length / students.length)*100).toFixed(2)}% of students did not get assigned to anything</li>
            </ul>
            <div id="activityStatsDiv">
            <h1>Activity Stats</h1>
            <p>% First, second, third choicers, refers to the % of people assigned to the activity who put it as that choice number</p>
            {activityStatsTsx}
            </div>
        </div>
        </>
    )
}