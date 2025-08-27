export async function apiAddRecipe(name, ingredients, prepTimeMinutes) {
  try {
    const response = await fetch("https://dummyjson.com/recipes/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        ingredients,
        prepTimeMinutes,
      }),
    });

    const json = await response.json();
    return json;
  } catch (err) {
    console.error("error when adding recipe", err);
    throw err;
  }
}
