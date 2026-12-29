import { wrap } from "comlink";
import { SortingOptions } from "../help/misc";
import { FinishedStudent, Student } from "../help/students";
import { WorkerApi } from "./sortWorker";
async function sortStudents(students:Array<Student>, activitySizesMap:Map<string, number>, options:SortingOptions):Promise<FinishedStudent[]> {
    console.log("beggining teh sort");
    const worker = new Worker(new URL('./sortWorker', import.meta.url), {type: "module"});
    const wrappedWorker = wrap<WorkerApi>(worker);
    const studentsResult = await wrappedWorker.doSort(students, activitySizesMap, options);
    worker.terminate();
    return studentsResult;
}

export {sortStudents};