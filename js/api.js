export const getUser = async (username) => {
  const url = `https://api.github.com/users/${username}`;
  try {
    const response = await fetch(url);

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
