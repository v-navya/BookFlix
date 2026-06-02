const API_URL =
  "https://openlibrary.org/search.json?q=";

export const fetchBooks = async (query) => {
  try {
    const response = await fetch(
      `${API_URL}${encodeURIComponent(query)}`
    );

    const data = await response.json();

    return data.docs || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};