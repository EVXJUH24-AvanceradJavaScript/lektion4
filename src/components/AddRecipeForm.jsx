import { useState } from "react";
import { apiAddRecipe } from "../api/recipes";
import "../styles/AddRecipeForm.css";

export function AddRecipeForm() {
  const [name, setName] = useState("");
  const [prepTimeMinutes, setPrepTimeMinutes] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const addIngredient = (event) => {
    event.preventDefault();
    setIngredients((current) => [...current, ingredient]);
    setIngredient("");
  };

  const onSubmit = (event) => {
    event.preventDefault();

    let errors = [];
    if (name.length === 0) {
      errors.push("Name may not be empty.");
    }

    if (prepTimeMinutes.length === 0) {
      errors.push("Please enter prep time minutes.");
    }

    if (errors.length > 0) {
      setValidationError(errors);
      return;
    }

    apiAddRecipe(name, ingredients, prepTimeMinutes)
      .then((res) => {
        setSuccess(true);
        setError(false);
      })
      .catch((err) => {
        setSuccess(false);
        setError(true);
      });
  };

  return (
    <form onSubmit={onSubmit}>
      <label>Name</label>
      <br />
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <br />

      <label>Prep time in minutes</label>
      <br />
      <input
        value={prepTimeMinutes}
        onChange={(event) => setPrepTimeMinutes(event.target.value)}
      />
      <br />

      <label>Ingredients</label>
      <br />
      <input
        value={ingredient}
        onChange={(event) => setIngredient(event.target.value)}
      />
      <button onClick={addIngredient}>Add</button>
      <br />

      <ul>
        {ingredients.map((ingredient, i) => (
          <li key={i}>{ingredient}</li>
        ))}
      </ul>

      {success && (
        <div className="success-message">Recipe uploaded successfully!</div>
      )}
      {error && (
        <div className="error-message">
          Failed to upload recipe! Please try again.
        </div>
      )}

      {validationError && (
        <div className="error-message">
          {validationError.map((err) => (
            <div>{err}</div>
          ))}
        </div>
      )}
      <button type="submit">Save Recipe</button>
    </form>
  );
}
