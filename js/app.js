import { getUser, getRepos } from "./api.js";

const form = document.querySelector(".searchbar");
const input = document.querySelector("[data-search]");
const searchBtn = document.querySelector(".searchbar__sbtn");
const errorBox = document.querySelector(".errors-container");
const errorMsg = document.querySelector(".error__message");
const userContainer = document.querySelector(".user-info");

let typingTimer;

const performSearch = async (username) => {
  errorBox.classList.add("hidden");
  userContainer.classList.add("hidden");
  searchBtn.textContent = "Loading...";
  searchBtn.disabled = true;

  try {
    const userData = await getUser(username);
    const userRepos = await getRepos(username);

    console.log("API Data received:", userData);
    console.log("API repos received:", userRepos);

    userContainer.classList.remove("hidden");
    const userInfoSide = document.createElement("div");
    const userProjects = document.createElement("div");

    userInfoSide.className = "user-info-sidebar";
    userProjects.className = "user-projects";

    userContainer.innerHTML = "";

    userInfoSide.innerHTML = `
    <img
      class="avatar"
      src="${userData.avatar_url}"
      alt="${userData.login || userData.name} profile picture"
    />
  
    <h1 class="user-info__name">${userData.login || userData.name}</h1>
    <p class="user-info__followers">
      <img src="./assets/icon-person.png" alt="followers" />
      <span>${userData.followers}</span>
    </p>
    `;

    const repoExists = userRepos.length;

    if (repoExists === 0) {
      userProjects.innerHTML =
        '<div class="repo-message-container"><p class="message">This user does not have any repositories.</p></div>';
    } else {
      const firstFiveRepos = userRepos
        .slice(0, 5)
        .map((repo) => {
          return `
      
        <div class="user-repo">
          <div class="project-info">
            <svg
              aria-hidden="true"
              data-component="Octicon"
              height="16"
              viewBox="0 0 16 16"
              version="1.1"
              width="16"
              data-view-component="true"
              class="octicon octicon-repo mr-1 tmp-mr-1 color-fg-muted"
            >
              <path
                d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"
              ></path>
            </svg>
            <div class="repo-title">
              <a href="${repo.html_url}"
                ><span class="repo-title__name">${repo.name}</span></a
              >
              <span class="repo-info__visible">${repo.private ? "Private" : "Public"}</span>
            </div>
          </div>

          <p class="repo-desc">${repo.description || ""}</p>
          <div class="repo-info">
            <div class="repo-info__techs">${repo.language || ""}</div>
            <div class="repo-info__starred">
              <img src="./assets/star.png" alt="starred project icon" />
              <span class="starred-num">${repo.stargazers_count}</span>
            </div>
            <div class="repo-info__forks">
              <img
                src="./assets/icon-code-fork.png"
                alt="forked project icon"
              /><span class="forked-num">${repo.forks_count}</span>
            </div>
          </div>
        </div>
      `;
        })
        .join("");
      userProjects.innerHTML =
        '<p class="category-name">Recent</p><div class="user-repos">' +
        firstFiveRepos +
        "</div>";
    }

    userContainer.appendChild(userInfoSide);
    userContainer.appendChild(userProjects);
  } catch (error) {
    let displayMessage = error.message;
    if (error instanceof TypeError && error.message.includes("fetch")) {
      displayMessage = "Network Problem! Check the internet connection.";

      console.error("Network Problem! Check the internet connection.");
    } else {
      console.error("Other JavaScript Error:", error.message);
    }
    userContainer.classList.add("hidden");
    errorBox.classList.remove("hidden");
    errorMsg.innerText = displayMessage;
    console.error("Eroare in interfata:", error.message);
  } finally {
    searchBtn.textContent = "Search";
    searchBtn.disabled = false;
  }
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const inputValue = input.value.trim();

  if (!inputValue) {
    errorBox.classList.remove("hidden");
    errorMsg.innerText = "Please enter a username";
    return;
  }

  await performSearch(inputValue);
});

input.addEventListener("input", (event) => {
  clearTimeout(typingTimer);
  const value = event.target.value.trim();

  if (!value) {
    userContainer.classList.add("hidden");
    errorBox.classList.add("hidden");
    return;
  }

  typingTimer = setTimeout(() => {
    performSearch(value);
  }, 600);
});
