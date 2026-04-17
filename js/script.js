

// Tab switch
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
    let si = (p.value * r.value * t.value) / 100;

    interestResult.innerText = "₹ " + si;
    interestBox.classList.remove("hide");
}

// Calories
function calcCalories() {
    let cal = 10*w.value + 6.25*h.value - 5*age.value + 5;

    calResult.innerText = Math.round(cal);
    calBox.classList.remove("hide");
}


