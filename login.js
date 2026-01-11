const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e)=>{
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if(user){
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("loginMessage").textContent = "Email ose fjalëkalim i gabuar!";
    document.getElementById("loginMessage").style.color = "red";
  }
});

// Auto redirect në dashboard nëse je i kyçur
if(localStorage.getItem("loggedIn") === "true"){
  window.location.href = "dashboard.html";
}
