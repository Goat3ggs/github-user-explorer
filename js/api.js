export const getUser = async (username) => {
  const url = `https://api.github.com/users/${username}`;
  try {
    const response = await fetch(url);

    if (response.status === 429 || response.status === 403) {
      const retryAfter = response.headers.get("Retry-After") || 5;

      if (retryAfter) {
        throw new Error(
          `You have exceeded the GitHub API limit. Try again after ${retryAfter} seconds.`,
        );
      }

      throw new Error(
        "You have exceeded the GitHub API limit. Please wait and try again later.",
      );
    }

    if (response.status === 404) {
      throw new Error("User not found.");
    }

    if (!response.ok) {
      throw new Error(
        `An error occurred while retrieving data. Status: ${response.status}`,
      );
    }

    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error("Error fetching user: ", error.message);
    throw error;
  }
};

export const getRepos = async (username) => {
  const repoUrl = `https://api.github.com/users/${username}/repos?sort=updated`;

  try {
    const response = await fetch(repoUrl);

    if (response.status === 429 || response.status === 403) {
      const retryAfter = response.headers.get("Retry-After") || 5;

      if (retryAfter) {
        throw new Error(
          `You have exceeded the GitHub API limit. Try again after ${retryAfter} seconds.`,
        );
      }

      throw new Error(
        "You have exceeded the GitHub API limit. Please wait and try again later.",
      );
    }

    if (response.status === 404) {
      throw new Error("Repositories not found.");
    }

    if (!response.ok) {
      throw new Error(
        `An error occurred while retrieving data. Status: ${response.status}`,
      );
    }

    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error("Error fetching user: ", error.message);
    throw error;
  }
};
