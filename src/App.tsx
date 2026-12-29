import { useState } from "react";
import { FinishedStudent, Student } from "./help/students";
import { sortStudents } from "./sorting/sortStarter";
import { StartScreen } from "./screens/StartScreen";
import { ActivitySizesScreen } from "./screens/ActivitySizesScreen";
import { getDefaultSortingOptions, SortingOptions } from "./help/misc";
import OptionsScreen from "./screens/OptionsScreen";
import CalculatingScreen from "./screens/CalculatingScreen";
import ResultsScreen from "./screens/ResultsScreen";
import InfoScreen from "./screens/InfoScreen";
import InstructionsScreen from "./screens/InstructionsScreen";
import OutputCsvFormatConverterScreen from "./screens/OutputCsvFormatConverterScreen";
import "./styles/common.css";

type ScreenNames = "startScreen" | "infoScreen" | "instructionsScreen" | "outputCsvFormatterScreen" | "optionsScreen" | "activitySizesScreen" | "calculatingScreen" | "resultsScreen";

function App() {
  const [studentsArr, setStudentsArray] = useState<Array<Student>>([]);
  const [rawActivitiesArr, setRawActivitiesArr] = useState<Array<string>>([]);
  const [sortingOptions, setSortingOptions] = useState<SortingOptions>(getDefaultSortingOptions());
  const [finishedStudents, setFinishedStudents] = useState<FinishedStudent[]>([]);
  const [screen, setScreen] = useState<ScreenNames>("startScreen");

  function onGoToInfoScreen() {
    setScreen("infoScreen");
  }
  function onGoToInstructionsScreen() {
    setScreen("instructionsScreen");
  }
  function onGoToOutputCsvFormatterScreen() {
    setScreen("outputCsvFormatterScreen");
  }
  function onGoToStartScreen() {
    if (finishedStudents.length > 0) {
      setFinishedStudents([]);
    }
    if (studentsArr.length > 0) {
      setStudentsArray([]);
    }
    if (rawActivitiesArr.length > 0) {
      setRawActivitiesArr([]);
    }
    setScreen("startScreen");
  }

  function onComputedData(studArr:Array<Student>, actArr:Array<string>) {
    setStudentsArray(studArr);
    setRawActivitiesArr(actArr);
    setScreen("optionsScreen");
  }
  function onFinishSettingOptions(options:SortingOptions) {
    setSortingOptions(options);
    setScreen("activitySizesScreen");
  }
  function onFinishSizes(sizesMap: Map<string, number>) {
    // setActivitySizesMap(sizesMap);
    sortStudents(studentsArr, sizesMap, sortingOptions).then((finalStuds:FinishedStudent[]) => {
      onFinishSorting(finalStuds);
    });
    setScreen("calculatingScreen");
  }
  function onFinishSorting(returnedStudentsArr:Array<FinishedStudent>) {
    setFinishedStudents(returnedStudentsArr);
    setScreen("resultsScreen");
  }

  if (screen == "startScreen") {
    return(
    <StartScreen onComputedData={onComputedData} onInfoScreen={onGoToInfoScreen} onInstructionsScreen={onGoToInstructionsScreen} onOutputCsvFormatterScreen={onGoToOutputCsvFormatterScreen}/>
    );
  } else if (screen == "infoScreen") {
    return(
    <InfoScreen onOk={onGoToStartScreen} />);
  } else if (screen == "instructionsScreen") {
    return (<InstructionsScreen onOk={onGoToStartScreen} />);
  } else if (screen == "optionsScreen") {
    return (
      <OptionsScreen onComplete={onFinishSettingOptions} sortingOptions={sortingOptions} setSortingOptions={setSortingOptions} activityNames={rawActivitiesArr} />
    );
  } else if (screen == "outputCsvFormatterScreen") {
    return (<OutputCsvFormatConverterScreen onOk={onGoToStartScreen} />);
  } else if (screen == "activitySizesScreen") {
    return (
    <ActivitySizesScreen activitiesRaw={rawActivitiesArr!} onFinishSizes={onFinishSizes} numberOfStudents={studentsArr.length}/>
    );
  } else if (screen == "calculatingScreen") {
    return (
      <CalculatingScreen />
    )
  } else if (screen == "resultsScreen") {
    return(
      <ResultsScreen students={finishedStudents} options={sortingOptions} backToStart={onGoToStartScreen} />
    )
  }
}


export default App
