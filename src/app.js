const signInForm = document.querySelector("#sign-in-form");

signInForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const displayName = document.querySelector("#display-name").value.trim();
  document.querySelector("#welcome-message").textContent = `Welcome, ${displayName}.`;
  document.querySelector("#sign-in").hidden = true;
  document.querySelector("#equipment").hidden = false;
  document.querySelector("#equipment-heading").focus();
});
