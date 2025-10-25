

// Function to validate password
function validatePassword(password) {
  if (password.length < 8) {
    console.log(" Password too short.");
  } else {
    console.log(" Password OK.");
  }
}

//  Using if/else
let password = "Password123";
validatePassword(password);


// Loop example
let passwords = ["short", "Password", "StrongPass123"];
for (let i = 0; i < passwords.length; i++) {
  console.log(`Checking password: ${passwords[i]}`);
  validatePassword(passwords[i]);
}
