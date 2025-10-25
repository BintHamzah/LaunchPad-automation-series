

//  declaring variable
const users = [
  { username: "fatimah", password: "Password123" },
  { username: "tester", password: "TestPass1" },
];

//  Validate password rules
function validatePasswordRules(pwd) {
  if (pwd.length < 8) return "Password too short.";
  if (!/[A-Z]/.test(pwd)) return "Must include uppercase letter.";
  if (!/[0-9]/.test(pwd)) return "Must include a number.";
  return "OK";
}

//  Login function
function login(username, password) {
  const user = users.find((u) => u.username === username);
  if (!user) return "User not found.";

  const validation = validatePasswordRules(password);
  if (validation !== "OK") return `${validation}`;

  if (user.password === password) return " Login successful!";
  else return "Incorrect password.";
}


console.log(login("fatimah", "Password123")); 
console.log(login("tester", "wrongPass"));     
console.log(login("testing", "Password123"));  
