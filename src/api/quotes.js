export async function apiFetchQuotes() {
  try {
    const response = await fetch("https://dummyjson.com/quotes");
    const json = await response.json();
    return json;
  } catch (err) {
    console.error("error fetching quotes", err);
    throw err;
  }
}
