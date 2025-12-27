document.addEventListener("DOMContentLoaded", function () {

  const firebaseURL = "https://fitness-contact-api-default-rtdb.firebaseio.com/contacts.json";

  const form = document.getElementById("contactForm");
  const status = document.getElementById("status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    fetch(firebaseURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
      })
    })
      .then(response => {
        if (response.ok) {
          status.innerText = "Message sent successfully ✅";
          status.style.color = "#A183E3";
          form.reset();
        } else {
          throw new Error("Failed");
        }
      })
      .catch(() => {
        status.innerText = "Failed to send message ❌";
        status.style.color = "red";
      });
  });
});
