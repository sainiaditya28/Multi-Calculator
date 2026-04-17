// Tabs
function switchTab(id, btn) {
    document.querySelectorAll("#bmi, #interest, #calories")
    .forEach(el => el.classList.add("hide"));

    document.getElementById(id).classList.remove("hide");

    document.querySelectorAll(".tabs button")
    .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
}

// BMI
function calcBMI() {
    let w = weight.value;
    let h = height.value / 100;

    if (!w || !h) return alert("Enter values");

    let bmi = (w / (h*h)).toFixed(2);

    let category = bmi < 18.5 ? "Underweight" :
                   bmi < 25 ? "Normal" :
                   bmi < 30 ? "Overweight" : "Obese";

    bmiValue.innerText = bmi;
    bmiCategory.innerText = category;

    bmiBox.classList.remove("hide");
}

// Interest
function calcInterest() {
    if (!p.value || !r.value || !t.value) return alert("Fill all fields");

    let si = (p.value * r.value * t.value) / 100;

    interestResult.innerText = "₹ " + si;
    interestBox.classList.remove("hide");
}

// Calories
let gender = "male";

function setGender(g, btn) {
    gender = g;

    document.querySelectorAll(".gender button")
    .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
}

function calcCalories() {
    let age = document.getElementById("age").value;
    let w = document.getElementById("w").value;
    let h = document.getElementById("h").value;
    let activity = document.getElementById("activity").value;

    if (!age || !w || !h || !activity) return alert("Fill all fields");

    let bmr = gender === "male"
        ? 10*w + 6.25*h - 5*age + 5
        : 10*w + 6.25*h - 5*age - 161;

    let calories = bmr * activity;

    calResult.innerText = Math.round(calories);
    calBox.classList.remove("hide");
}