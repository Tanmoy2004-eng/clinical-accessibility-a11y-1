(() => {
  "use strict";

  const form = document.getElementById("document-form");
  const input = document.getElementById("clinical-text");
  const error = document.getElementById("text-error");
  const clearButton = document.getElementById("clear-button");
  const announcement = document.getElementById("app-announcement");

  // Connect this event to your existing local processing API.
  // This front-end intentionally does not invent medical explanations.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      announcement.textContent = "Please enter the instruction text.";
      return;
    }
    error.hidden = true;
    input.removeAttribute("aria-invalid");
    announcement.textContent = "Text captured. Connect your local clinical processing endpoint to generate verified explanations.";
    document.getElementById("review-status").hidden = false;
    document.getElementById("output-en").textContent =
      "Input received. No medical explanation has been generated because the processing service is not connected. Connect your existing local backend and its validated English output here.";
    document.getElementById("output-bn").textContent =
      "ইনপুট গ্রহণ করা হয়েছে। যাচাইকৃত ব্যাখ্যা তৈরির পরিষেবা সংযুক্ত নেই।";
    document.getElementById("output-hi").textContent =
      "इनपुट प्राप्त हुआ। सत्यापित स्पष्टीकरण सेवा अभी कनेक्ट नहीं है।";
  });

  input.addEventListener("input", () => {
    if (input.value.trim()) {
      error.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  });

  clearButton.addEventListener("click", () => {
    input.value = "";
    error.hidden = true;
    input.removeAttribute("aria-invalid");
    document.getElementById("review-status").hidden = true;
    document.getElementById("output-en").textContent = "Your explanation will appear here after the application is connected to its processing service.";
    document.getElementById("output-bn").textContent = "প্রক্রিয়াকরণ পরিষেবা সংযুক্ত হলে ব্যাখ্যাটি এখানে দেখা যাবে।";
    document.getElementById("output-hi").textContent = "प्रसंस्करण सेवा जुड़ने के बाद स्पष्टीकरण यहाँ दिखाई देगा।";
    announcement.textContent = "Input cleared.";
    input.focus();
  });
})();
