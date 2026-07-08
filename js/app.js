import { getUser } from "./api.js";

const form = document.querySelector(".searchbar");
const input = document.querySelector("[data-search]");
const searchBtn = document.querySelector(".searchbar__sbtn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const inputValue = input.value.trim();

  if (!inputValue) return;

  try {
    const userData = await getUser(inputValue);
    console.log("API Data received:", userData);
  } catch (error) {
    console.error("Eroare in interfata:", error.message);
  } finally {
    input.value = "";
  }
});
