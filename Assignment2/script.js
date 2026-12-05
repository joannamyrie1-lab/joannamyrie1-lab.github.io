
/* Question 8: JavaScript Variables, Functions, and Events */
/* Gives students advice based on their selected study goal */

function showStudyTip() {

    // Gets the selected study goal
    let goal = document.querySelector('input[name="studyGoal"]:checked');

    // Stores the study tip
    let tip = "";

    // Displays a message if no goal is selected
    if (goal == null) {
        tip = "Please select a study goal.";
    }

    // Tip for improving grades
    else if (goal.value == "grades") {
        tip = "Review your notes after each class. Review graded assignemts to see where you went wrong. Be sure to study a little each day. DON'T WAIT TO CRAM FOR AN EXAM";
    }
    // Tip for better time management
    else if (goal.value == "time") {
        tip = "Create a weekly schedule, make a not of important assignments, and avoid leaving any until the last minute.";
    }

    // Tip for creating a steady routine
    else if (goal.value == "routine") {
        tip = "Set a regular study time each day, Don't over do it, be sure to take short breaks. Follow a consistent schedule that works for you.";
    }

    // Tip for organization
    else if (goal.value == "organization") {
        tip = "Keep your notes, assignments, and deadlines in one place where you can see them. Plan to track upcoming deadlines.";
    }

   // Displays the study tip in a pop-up box
        alert(tip);

}

/* Question 9: DOM Manipulation and Form Feedback */
/* Displays a personalized message after a valid form submission */

// Gets the student registration form
let studentForm = document.getElementById("studentForm");

// Gets the confirmation message area
let confirmationMessage = document.getElementById("confirmationMessage");

// Function to display the registration confirmation
function showConfirmation(event) {

    // Stops the page from refreshing when the form is submitted
    event.preventDefault();

    // Checks if all required fields are valid
    if (studentForm.checkValidity()) {

        // Gets the student's name and study goal
        let studentName = document.getElementById("name").value;
        let studyGoal = document.getElementById("goal").value;

        // Displays a personalized confirmation
        confirmationMessage.textContent =
            "Thank you, " + studentName +
            "! Your registration was successful. Your student planner is ready with the main study goal being " +
            studyGoal + ".";
    }
}

// function for form submission
studentForm.addEventListener("submit", showConfirmation);

// Clears the confirmation when the form is reset
studentForm.addEventListener("reset", function() {
    confirmationMessage.textContent = "";
});

