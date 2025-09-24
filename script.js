document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Show success message
  document.getElementById("form-message").textContent = "Thank you for your message!";
  
  // Clear form fields
  this.reset();
});
