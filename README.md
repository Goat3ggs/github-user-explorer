# GitHub User Explorer

GitHub User Explorer is a web application that allows users to search for a GitHub profile by username and display profile details, followers count, and recent repositories.

## Demo

[Live Demo](https://goat3ggs.github.io/github-user-explorer/)

## Screenshot

![GitHub User Explorer Screenshot](./assets/github-explorer-display.png)

## Features

- Search GitHub users by username
- Display user profile information
- Display follower count
- Display recent repositories
- Handle loading and error states
- Instant search with debounce
- Responsive layout

## Tech Stack

- HTML
- CSS
- JavaScript
- ES Modules
- Fetch API
- async/await
- try/catch/finally

## Project structure

```text
project/
├── assets/
│   └── many-assets
├── css/
│   ├── base.css
│   ├── components.css
│   └── main.css
├── js/
│   ├── api.js
│   └── app.js
├── index.html
└── README.md
```

## What I learned

GitHub User Explorer taught me how to properly handle the API ── how to call it and extract the necessary information from it, how to check and catch possible errors. It also taught me an interesting concept, namely, the debounce concept, which allowed me to implement the instant search functionality.

Through this project, I improved my understanding of:

- Event Loop
- Fetch
- Error handling
- Debounce
- ES Modules
- Code organization across multiple files

## Future Improvements

- Add interactivity with the buttons from the repository
- Create multipages where I can display all users first, and after clicking open the profile of a user
- Add drag-and-drop support for repository cards
