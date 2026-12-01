const contactForm = document.querySelector("#contact-form");
const contactFields = contactForm.querySelector("fieldset");
const contactButton = contactForm.querySelector('button[type="submit"]');
const contactAvailability = document.querySelector("#form-availability");
const contactFeedback = document.querySelector("#form-feedback");
const contactEndpoint = contactForm.dataset.endpoint.trim();

if (/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(contactEndpoint)) {
  contactFields.disabled = false;
  contactAvailability.hidden = true;
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (contactFields.disabled || contactButton.disabled || !contactForm.reportValidity()) return;

  contactButton.disabled = true;
  contactFeedback.hidden = false;
  contactFeedback.textContent = "Sending your inquiry…";

  try {
    const response = await fetch(contactEndpoint, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
      redirect: "error",
      credentials: "omit",
    });
    if (!response.ok) throw new Error("Form delivery was not accepted.");

    contactForm.reset();
    contactForm.hidden = true;
    contactFeedback.textContent = "Thank you. Your inquiry has been submitted. You should receive a response within 48 business hours. Business hours are 8:00 a.m.–5:00 p.m., Monday through Friday.";
    contactFeedback.focus();
  } catch (error) {
    contactFeedback.textContent = "Your inquiry could not be submitted. Please try again or use the Psychology Today contact options above.";
    contactFeedback.focus();
  } finally {
    contactButton.disabled = false;
  }
});
