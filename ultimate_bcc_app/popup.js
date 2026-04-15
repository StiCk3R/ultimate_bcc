//This will be our little database that is stored in the code
const groups = {
  team: ["teama@gmail.com", "teamb@gmail.com"], //table teams with the following email addresses
  personal: ["teamc@gmail.com", "teamd@gmail.com"], // tabke personal with the following email addresses
};
//This is an anonymous function that will run once the button from the extenstion is clicked
document.getElementById("click").onclick = () => {
  const selected = document.getElementById("group").value; //This line of code will detect wich group of emails the user selected from the dropdown
  const emails = groups[selected]; //This will get the email from that group
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    // This line detects the current tab and if it is gmail will execute the code insite of the function\
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "applyBCC",
      emails: emails,
    });
  });
};
//This is the function that will open the dashboard when the button from popup is clicked
document.getElementById("opendashboard").onclick = () => {
  chrome.runtime.openOptionsPage();
};
