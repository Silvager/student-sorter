import { getCleanedName, removeDuplicatesFromArray } from "../help/misc";
import {expect, test} from "vitest";
test("Clean name formatting function", () => {
    expect(getCleanedName("roZzle pookie-pringle ")).toBe("Rozzle Pookie-Pringle");
});
const testInput = ["skibidi", "rizz", "sigma", "skibidi", "gyatt"];
const expectedOutput = ["skibidi", "rizz", "sigma", "gyatt"];
test("Remove duplicates from array function", () => {
    expect(JSON.stringify(removeDuplicatesFromArray(testInput))).toBe(JSON.stringify(expectedOutput));
});