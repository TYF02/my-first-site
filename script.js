// 1) Grab the button from the page (DOM = the page structure) //
// querySelector() finds an element in HTML //
const themeBtn = document.querySelector("#themeBtn");

// Safety check: if button isn't found, stop running
if (!themeBtn) {
  console.log("Theme button not found.");
} else {
  // 2) Load saved theme from previous visits (if any)
  const savedTheme = localStorage.getItem("theme"); // "dark" or null

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  }

  // 3) When the button is clicked, toggle dark mode //
  // addEventListener() listens for clicks //
  // classList.toggle() adds/removes a class //
  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    // Update button text + accessibility state
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");

    // Save preference so it stays after refresh //
    // localStorage remembers your choice //
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// ----- Contact form validation (runs only on contact.html if form exists) ----- //
const contactForm = document.querySelector("#contactForm");
const formMsg = document.querySelector("#formMsg");

if (contactForm && formMsg) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from refreshing/submitting for now //

    // Reset previous UI state //
    formMsg.textContent = " ";
    [nameInput, emailInput, messageInput].forEach((e1) =>
      e1.classList.remove("input-error")
    );

    // Read values (trim removes extra spaces) //
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Simple checks //
    let hasError = false;

    if (name.length < 2) {
      nameInput.classList.add("input-error");
      hasError = true;
    }

    // Very simple email check (good enough for Day 5) //
    if (!email.includes("@") || !email.includes(".")) {
      emailInput.classList.add("input-error");
      hasError = true;
    }

    if (message.length < 10) {
      messageInput.classList.add("input-error");
      hasError = true;
    }

    if (hasError) {
      formMsg.textContent = "Please fix the highlighted fields.";
      return;
    }

    // Success (for now we just show a message and clear the form) //
    formMsg.textContent =
      "✅ Message ready! (We'll learn how to actually send it later.)";
    contactForm.reset();
  });
}
