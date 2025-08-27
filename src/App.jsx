import { useEffect, useState } from "react";
import "./App.css";
import { apiFetchQuotes } from "./api/quotes";
import { AddRecipeForm } from "./components/AddRecipeForm";

function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    //apiFetchQuotes((quotes) => setQuotes(quotes.quotes));

    apiFetchQuotes()
      .then((quotes) => setQuotes(quotes.quotes))
      .catch((err) => {
        // TODO: Send error notification
        setQuotes(null);
      });
  }, []);

  return (
    <>
      <AddRecipeForm />
      {quotes.map((quote) => (
        <div>
          <h2>{quote.author}</h2>
          <p>{quote.quote}</p>
        </div>
      ))}
    </>
  );
}

/*function App() {
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then(setQuote);
  }, []);

  return (
    <>
      {quote === null ? (
        <p>Loading data...</p>
      ) : (
        <div>
          <h2>{quote.author}</h2>
          <p>{quote.quote}</p>
        </div>
      )}
    </>
  );
}*/

export default App;
