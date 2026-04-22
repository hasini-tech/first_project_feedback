function nextStep(step) {
    // Hide all steps
    const steps = document.getElementsByClassName("form-step");
    for (let i = 0; i < steps.length; i++) {
        steps[i].style.display = "none";
    }
    // Show the selected step
    document.getElementById("step" + step).style.display = "block";
}

function submitFeedback() {
    const form = document.forms[0];
    const service = form.service.value;
    const employee = form.employee.value;
    const rating = form.rating.value;

    alert(`Thank you for your feedback!\nService Remembered: ${service}\nEmployee: ${employee}\nRating: ${rating}`);
    form.reset();
    nextStep(1); // Reset to first step
}
