const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");

if (passwordInput && togglePasswordBtn) {

  togglePasswordBtn.addEventListener("click", () => {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

  });

}

const form = document.getElementById("loginForm");

if (form && !window.validateAdmin) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
      "Login submitted for " +
      document.getElementById("email").value
    );

  });

}