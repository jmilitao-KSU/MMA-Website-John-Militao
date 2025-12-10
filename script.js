/* Cunha MMA Quiz Functions */

/**
 * Check all quiz answers and display results
 */
function checkAnswers() {
  var score = 0;
  var details = "";
  
  /* Question 1: Fill in blank */
  var q1 = document.getElementById("answer1").value.toLowerCase();
  if (q1 == "n" || q1 == "no" || q1 == "N" || q1 == "No") {
    score++;
    details += "<p class='correct'>Question 1: Correct! We don't offer boxing at the moment.</p>";
  } else {
    details += "<p class='wrong'>Question 1: Wrong. Correct answer: N</p>";
  }
  
  /* Question 2: Multiple choice (checkbox) */
  var q2Headbutts = document.querySelector('input[name="q2"][value="headbutts"]');
  var q2Biting = document.querySelector('input[name="q2"][value="biting"]');

  if (q2Headbutts && q2Headbutts.checked || (q2Biting && q2Biting.checked)) {
    score++;
    details += "<p class='correct'>Question 2: Correct! Headbutts and Biting are not allowed.</p>";
  } else {
    details += "<p class='wrong'>Question 2: Wrong. Correct answer: Headbutts & Biting</p>";
  }
  
  /* Question 3: Multiple choice (radio) */
  var q3 = document.querySelector('input[name="q3"]:checked');
  if (q3 && q3.value == "andre") {
    score++;
    details += "<p class='correct'>Question 3: Correct! Andre is our Gi coach.</p>";
  } else {
    details += "<p class='wrong'>Question 3: Wrong. Correct answer: Andre Cunha</p>";
  }
  
  /* Question 4: Multiple choice (radio) */
  var q4 = document.querySelector('input[name="q4"]:checked');
  if (q4 && q4.value == "marietta") {
    score++;
    details += "<p class='correct'>Question 4: Correct! We're in Marietta.</p>";
  } else {
    details += "<p class='wrong'>Question 4: Wrong. Correct answer: Marietta</p>";
  }
  
  /* Question 5: Multiple choice (radio) */
  var q5 = document.querySelector('input[name="q5"]:checked');
  if (q5 && q5.value == "yes") {
    score++;
    details += "<p class='correct'>Question 5: Correct! Everyone is welcome!</p>";
  } else {
    details += "<p class='wrong'>Question 5: Wrong. Correct answer: Yes</p>";
  }
  
  /* Calculate and display results */
  var percentage = (score / 5) * 100;
  var passFail = percentage >= 70 ? "<p class='correct'>You Passed!</p>" : "<p class='wrong'>Try Again!</p>";
  
  document.getElementById("score").innerHTML = "<h3>" + passFail + " Score: " + score + "/5 (" + percentage + "%)</h3>";
  document.getElementById("details").innerHTML = details;
  document.getElementById("results").style.display = "block";
}

/**
 * Reset quiz to initial state
 */
function resetQuiz() {
  /* Clear text input */
  document.getElementById("answer1").value = "";
  
  /* Uncheck all radio buttons */
  var radios = document.querySelectorAll('input[type="radio"]');
  for (var i = 0; i < radios.length; i++) {
    radios[i].checked = false;
  }
  
  /* Uncheck all checkboxes */
  var checkboxes = document.querySelectorAll('input[type="checkbox"]');
  for (var i = 0; i < checkboxes.length; i++) {
    checkboxes[i].checked = false;
  }
  
  /* Hide results section */
  document.getElementById("results").style.display = "none";
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Gallery JavaScript

document.addEventListener('DOMContentLoaded', function() {
  var items = document.querySelectorAll('.gallery-item');
  items.forEach(function(item) {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
    });
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
});

