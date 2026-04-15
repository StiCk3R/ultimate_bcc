//This is the main code of the app and the brain for everything
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "applyBCC") {
    startComposeAndApply(msg.emails);
  }
});

function setNativeValue(el, value) {
  const setter =
    Object.getOwnPropertyDescriptor(el, "value")?.set ||
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value")?.set;

  if (setter)
    setter.call(el, value); // If the real setter was found, use it like a real human typing
  else el.value = value; // Otherwise set it normally
}

function startComposeAndApply(emails) {
  const composeBtn =
    document.querySelector(".T-I.T-I-KE.L3") || // Selects gmail compose button
    document.querySelector('[gh="cm"]'); // If the first selector does not work try another way
  if (!composeBtn) {
    console.log("Compose button not found");
    return; // If the compose button was not found return a error message in the console
  }

  composeBtn.click(); // The app itself clicks compose
  // Now the app will wait for the compose window to appear
  waitForCompose((dialog) => {
    applyBCC(dialog, emails); // Once the compose window is already appear on the screen paste the emails
  });
}
//This will be a function that will wait for the dialog to appear and callback is what to do after it appears
function waitForCompose(callback) {
  const interval = setInterval(() => {
    // We will set an interval of 300ms so the code runs continously until the dialog is not found
    const dialog = document.querySelector('div[role="dialog"]'); // This will try to find the compose window
    if (dialog) {
      // If the dialog is found
      clearInterval(interval); // This line will stop checking
      callback(dialog); // After it stops checking it will go to the next line
    }
  }, 300);
}

// This is the function to insert emails where dialog is compose window and emails are the email list
function applyBCC(dialog, emails) {
  //This will try to find the bcc button insite the dialog
  const bccBtn =
    dialog.querySelector('[aria-label*="Bcc"]') ||
    dialog.querySelector('[data-tooltip*="Bcc"]');

  if (bccBtn) bccBtn.click(); // If the bcc button is found the app will automatically click on it
  // This will set a bit of timout
  setTimeout(() => {
    const input = dialog.querySelector(
      'input[aria-label="BCC recipients"], input[aria-label*="BCC"]', // Select from dialog the correct input
    );
    // If the BCC input was not found trigger a error message
    if (!input) {
      console.log("INPUT NOT FOUND"); // Error message
      return;
    }
    const text = emails.join(", "); // This will convert the list of emails into plain text
    input.focus(); // Clicks inside the gmail bcc field
    setNativeValue(input, text); // This will inser the text using special method
    input.dispatchEvent(new Event("input", { bubbles: true })); // This will tell to gmail that the user is typing
    input.dispatchEvent(new Event("change", { bubbles: true })); // This will tell to gmail that the value was changed
    console.log("BCC APPLIED", text);
  }, 600);
}
