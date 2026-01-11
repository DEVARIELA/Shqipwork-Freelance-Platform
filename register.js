const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const surname = document.getElementById("surname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  // Merr "database" nga localStorage ose krijo array të ri
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Kontrollo nëse email ekziston
  if(users.find(u => u.email === email)){
    document.getElementById("message").textContent = "Email ekziston!";
    document.getElementById("message").style.color = "red";
    return;
  }

  // Shto user-in e ri
  const newUser = { id: users.length + 1, name, surname, email, password, role };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("message").textContent = "Regjistrimi u krye me sukses!";
  document.getElementById("message").style.color = "green";

  registerForm.reset();
});
