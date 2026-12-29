# Student Sorter
A program to automatically sort students into intensives, clubs, etc. for Expeditionary Learning schools- using the data gathered from google forms.


# Protocol:
- Input must be csv
- The first row of the table is the questions
- After that, each row is a student.
Each colum needs something specific:
0: timestamp
1: student's first name
2: students's last name
3: Student's grade
4: Crew leader name
5, 6, 7, etc. their choices in order
# How to do stuff in the program
If you find that in the end an activity has too few students,
you can set it's max students to 0 and re run the sort 


# Project Structure
App.tsx has the main React component.
It keeps track of which screen the user is on, and stores information that is used across multiple screens.
## Screens
Each screen is a React component. The screens are stored in the screens folder.
Any sub-components are usually in the same file unless they are very long.
The screen components are at the bottom of their files.
## Styles
If a screen needs specific styles, it loads them from a stylesheet with it's name, in the styles folder.
## Helper functions and stuff
If there is functionality which is very long and is not deeply tied to a component, it is in the help folder
Stuff like validator, stats, etc. are groupings of functionality that the screens use.
The misc.ts file has lots of small types and functions used throughout the project.
## Extra components
Screen components often declare sub components in the same file.
However, if those are super long I can also put them in a file in the extraComponents folder
## tests
The test scripts are in the test folder.
There are not tests for everything in the project, and the tests are not exhaustive, but they do smthn.
They are with vitest.
Run with "npm run test"