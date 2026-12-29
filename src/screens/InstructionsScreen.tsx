import "../styles/infoAndInstructionsStyles.css";
interface InstructionsScreenProps {
    onOk: ()=>void
}
export default function InstructionsScreen({onOk}:InstructionsScreenProps) {
    return (
        <>
        <h1>Detailed Instructions</h1>
        <button onClick={onOk} className="backButton">Back</button>
        <h2>Form Setup</h2>
        <p>First, you need to make sure the google form is formatted like this:</p>
        <ol>
            <li>First Name</li>
            <li>Last Name</li>
            <li>Grade they are in</li>
            <li>Name of their crew leader</li>
            <li>First Choice</li>
            <li>Second Choice</li>
            <li>(You can add more choices in order, as many as you want)</li>
        </ol>
        <p>Google forms automattically adds a first column with the time the student filled out the form. Please do not remove this.</p>
        <h2>Getting the CSV file</h2>
        <p>Next, once all the students have filled out the form, go to the spreadsheet which has the data.</p>
        <p>Click File{"->"}Download and then select Comma Separated Values (.csv)</p>
        <h2>Uploading file</h2>
        <p>Next, go to the start screen of this program. Click the browse button, and then select the file you outputted from google sheets.</p>
        <h2>Sort Settings</h2>
        <p>Next, you will be brought to a screen where you can set the sorting settings.</p>
        <p>You can specify the default priority, and then priority overrides for specific activities.</p>
        <p>The choices are:</p>
        <ol>
            <li>Egalitarian: Every person has the same priority</li>
            <li>Older Grades Priority: Seniors are prioritized to get their choices over juniors, who are prioritized over sophmores, etc.</li>
            <li>Seniors priority: Seniors are prioritized over everyone else, who is treated equally.</li>
        </ol>
        <p>Setting default priority means that all activities will have that priority unless they have an override.</p>
        <h3>Activity Overrides</h3>
        <p>Activity priority overrides are completely optional, but you can create as many as you want.</p>
        <p>They work in a very particular way. It means that among those who put that activity as their first choice, they will have priority getting into that specific activity, according to the override.</p>
        <p>The priority overrides do not apply to people who did not put it as their first choice.</p>
        <p>Since the overrides are run before the general sort, it also means that in certain cases if the activity is popular, it may be harder to get in as a second choice no matter what the override is set as.</p>
        <h2>Activity Sizes</h2>
        <p>Next, you will go to a screen where you specify the max amount of students that each activity can have.</p>
        <p>To disable an activity, set it's size to 0</p>
        <p>The program may stop you from moving on if there is a problem with the formatting.</p>
        <p>A problem may occur if you forget to set the max for a particular activity, or set it as text or something.</p>
        <h2>Results</h2>
        <p>The sort will be run, and then you will be taken to a screen showing the results.</p>
        <p>On this screen, you can see the statistics of the sort, and also download the results.</p>
        <p>You can download CSV files organized in various ways, and an image of the sorting stats.</p>
        <p>You can then import the CSV files into google sheets, and your good!</p>
        <h4>Important note: since randomness is involved in the sort, you won't necessarily get the same results running the sort multiple times with the same parameters.</h4>
        <h4>Therefore, you should download all the files you think you might need before running the sort again.</h4>
        <h4>You can also use the Output CSV Format Converter, if you need a different format and forgot to download it.</h4>
        <h2>How to use the Output CSV Format Converter</h2>
        <p>After downloading one or more of the files, you will probably make changes manually.</p>
        <p>You can use the CSV Format Converter to get versions of your modified file organized in different ways.</p>
        <p>You can access the CSV Format Converter from the start screen.</p>
        <p>We will assume that you have uploaded the origonal output to google sheets, and made changes.</p>
        <p>Next, download your new version. Do File{"->"}Download and then select Comma Separated Values (.csv)</p>
        <p>Now, make sure your file has a proper name. The program needs particular names in order to know what it's working with.</p>
        <p>Your modified file needs to have "activity-organized", "crew-organized", "student-organized", or "grade-organized" somewhere in it's name, depending on how it is organized</p>
        <p>Next, take the modified file and upload it to the CSV Format Converter screen.</p>
        <p>Something to keep in mind is that the program will store people's advisors and grades internally when you run the sort.</p>
        <p>If you add in students to a modified file and upload it to the reformatter, the new students' advisors and grades will be unknown. Therefore, they will just be put into an "Unknown Advisor" crew in the crew-oriented format, and grade -1 in the grade-oriented format, and you can move them manually. This has no effect on downloading the other formats.</p>
        <p>If you have not run the sort yet, it will not know anyone's crews and grades and will put everyone in the "Unknown Advisor" crew in the crew-organized format, and grade -1 in the grade-organized format.</p>
        <p>After uploading a valid file, you can then download all three file types (even the one you just uploaded lol)</p>
        <p>The students may not be listed in the same order after conversion, but the actual information stays the same.</p>
        </>
    )
}