// ==============================
// LOGIN FORM VALIDATION
// ==============================

function validateLogin() {

    let email = document.forms["loginForm"]["email"].value.trim();
    let password = document.forms["loginForm"]["password"].value.trim();

    if (email === "" || password === "") {
        alert("Please fill all fields.");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }

    alert("Login Validation Successful!");

    return false;
}


// ==============================
// REGISTRATION FORM VALIDATION
// ==============================

function validateRegister() {

    let name = document.forms["registerForm"]["fullname"].value.trim();
    let email = document.forms["registerForm"]["email"].value.trim();
    let mobile = document.forms["registerForm"]["mobile"].value.trim();
    let password = document.forms["registerForm"]["password"].value;
    let confirmPassword = document.forms["registerForm"]["confirmPassword"].value;

    if (name === "" || email === "" || mobile === "" ||
        password === "" || confirmPassword === "") {

        alert("Please fill all required fields.");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email.");
        return false;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Mobile number must contain exactly 10 digits.");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    alert("Registration Successful!");

    return false;
}


// ==============================
// JOB POSTING FORM VALIDATION
// ==============================

function validateJob() {

    let title = document.forms["jobForm"]["jobTitle"].value.trim();
    let company = document.forms["jobForm"]["companyName"].value.trim();
    let location = document.forms["jobForm"]["location"].value.trim();
    let salary = document.forms["jobForm"]["salary"].value.trim();

    if (title === "" || company === "" ||
        location === "" || salary === "") {

        alert("Please fill all required fields.");
        return false;
    }

    alert("Job Posted Successfully!");

    return false;
}


// ==============================
// JOB SEARCH VALIDATION
// ==============================

function validateSearch() {

    let keyword = document.forms["searchForm"]["keyword"].value.trim();
    let location = document.forms["searchForm"]["location"].value.trim();

    if (keyword === "" && location === "") {
        alert("Please enter a Job Title or Location.");
        return false;
    }

    alert("Searching Jobs...");

    return false;
}


// ==============================
// APPLY FORM VALIDATION
// ==============================

function validateApply() {

    let name = document.getElementsByName("fullname")[0].value.trim();
    let email = document.getElementsByName("email")[0].value.trim();
    let mobile = document.getElementsByName("mobile")[0].value.trim();
    let job = document.getElementsByName("jobtitle")[0].value.trim();

    if (name === "" || email === "" || mobile === "" || job === "") {
        alert("Please fill all the required fields.");
        return false;
    }

    alert("🎉 Successfully applied for the job!");

    document.forms["applyForm"].reset();

    return false;
}
function searchJobs() {
    let input = document.getElementById("searchInput").value.toLowerCase().trim();

    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(function(job) {
        let text = job.textContent.toLowerCase();

        if (text.includes(input) || input === "") {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });
}
function searchHomeJobs() {

    let input = document.getElementById("homeSearch").value.toLowerCase().trim();

    let jobs = document.getElementsByClassName("job-card");

    for (let i = 0; i < jobs.length; i++) {

        let text = jobs[i].innerText.toLowerCase();

        if (text.indexOf(input) !== -1 || input === "") {
            jobs[i].style.display = "";
        } else {
            jobs[i].style.display = "none";
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("msg");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // STOP PAGE RELOAD

        msg.innerText = "Message sent successfully. Thank you!";
        msg.style.color = "green";
        msg.style.fontWeight = "bold";

        form.reset();

        setTimeout(() => {
            msg.innerText = "";
        }, 3000);
    });
});