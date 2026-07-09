export const getUser = async (username) => {
  const url = `https://api.github.com/users/${username}`;
  try {
    const response = await fetch(url);

    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After") || 5;
      console.warn(
        `You have exceeded the search limit. Try again after ${retryAfter} seconds...`,
      );
      await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
      return getUser(username);
    }

    if (!response.ok) {
      throw new Error(`User not found. Response status: ${response.status}`);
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

    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After") || 5;
      console.warn(
        `You have exceeded the search limit. Try again after ${retryAfter} seconds...`,
      );
      await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
      return getRepos(username);
    }

    if (!response.ok) {
      throw new Error(`User not found. Response status: ${response.status}`);
    }

    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error("Error fetching user: ", error.message);
    throw error;
  }
};
