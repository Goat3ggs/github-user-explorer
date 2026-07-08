import { getUser } from "./api.js";

const form = document.querySelector(".searchbar");
const input = document.querySelector("[data-search]");
const searchBtn = document.querySelector(".searchbar__sbtn");
const errorBox = document.querySelector(".errors-container");
const errorMsg = document.querySelector(".error__message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const inputValue = input.value.trim();

  if (!inputValue) {
    errorBox.classList.remove("hidden");
    errorMsg.innerText = "Please enter a username";
    return;
  }
  errorBox.classList.add("hidden");
  searchBtn.textContent = "Loading...";
  searchBtn.disabled = true;

  try {
    const userData = await getUser(inputValue);
    console.log("API Data received:", userData);
  } catch (error) {
    let displayMessage = error.message;
    if (error instanceof TypeError && error.message.includes("fetch")) {
      displayMessage = "Network Problem! Check the internet connection.";
      console.error("Network Problem! Check the internet connection.");
    } else {
      console.error("Other JavaScript Error:", error.message);
    }

    errorBox.classList.remove("hidden");
    errorMsg.innerText = displayMessage;
    console.error("Eroare in interfata:", error.message);
  } finally {
    searchBtn.textContent = "Search";
    searchBtn.disabled = false;
    input.value = "";
  }
});
