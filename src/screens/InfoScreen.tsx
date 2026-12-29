import "../styles/infoAndInstructionsStyles.css";
interface InfoScreenProps {
    onOk: ()=>void
}
export default function InfoScreen({onOk}:InfoScreenProps) {
    return (
        <>
        <h1>Info and Tips</h1>
        <button onClick={onOk} className="backButton">Back</button>
        <h2>Random tips</h2>
        <ul>
            <li>If you find that an activity has too few students and want to cancel it, simply set it's size to 0 and re-sort</li>
            <li>Since there is randomness in the algorithm, the same sort with the same options will not result in the same output. Therefore, you should download all the files you need before running the sort again.</li>
            <li>If you need to add more people who forgot to sign up, run the sort and add them to the output csv. Then upload the modified csv to the reformatter to get it in all the formats.</li>
        </ul>
        <h2>How does the algorithm work?</h2>
        <p>The algorithm will first order all the students based on the sorting priority.</p>
        <p>Then, it will go down the list from start to finish. It will see if the student's first choice is full, and if not will put them in it.</p>
        <p>If it is full, it will put them in their second or third choice etc.</p>
        <h2>How do activity priority overrides work?</h2>
        <p>Activity priority overrides mean that there should be a different from default sorting priority for a specific activity.</p>
        <p>This override only applies to people who put that activity as their first choice.</p>
        <p>If the activity fills up, people who put it as their first choice can be put into something else (second choice etc.)</p>
        <p>If it does not fill up, people who did not put it as their first choice may still get in assuming their first choice is full.</p>
        <p>Something to consiter with overrides, is that in an override first choicers are prioritized over second choicers, more than second choicers over third choicers.</p>
        <h2>What format should the file be in?</h2>
        <p>
        It should be a csv file outputted from google forms.
        The form needs to have these questions, in this order:
        </p>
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
        <h2>Random Features</h2>
        <ul>
            <li>If the same person does the form twice, their earlier response will be discarded.</li>
            <li>People's names will be properly capitalized</li>
            <li>Data uploaded to the website doesn't actually leave your computer</li>
        </ul>
        </>
    )
}