function welcomeUser(name = "Guest", isMember) {
  if (isMember === true) {
    alert(`Welcome back, VIP ${name}!`);
  } else {
    alert(`Hello and welcome, ${name}!`);
  }
}

// Get input from the user
let inputName = prompt("Enter your name:");
let inputMember = confirm("Are you a member? (OK for Yes, Cancel for No)");

// Use the default "Guest" if the name is left blank
if (inputName === "") {
  welcomeUser(undefined, inputMember);
} else {
  welcomeUser(inputName, inputMember);
}
