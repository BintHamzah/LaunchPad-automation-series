
const readline = require("readline");

//  Create an interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//  Sample user database
const users = [
  { email: "fatimah@example.com", password: "Password123" },
  { email: "tester@example.com", password: "TestPass1" },
];

// Reusable function to validate login
function login(email, password) {
  const user = users.find((u) => u.email === email);

  if (!user) {
    return "Error: User not found.";
  }

  if (user.password !== password) {
    return "Error: Incorrect password.";
  }

  return "Login successful! Welcome " + email;
}

// Ask for user input
rl.question("Enter your email: ", function (email) {
  rl.question("Enter your password: ", function (password) {
    const result = login(email, password);
    console.log(result);
    rl.close();
  });
});
