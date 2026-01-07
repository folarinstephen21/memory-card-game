import { useEffect, useState } from "react";
import Header from "./components/Header";
import CardGrid from "./components/CardGrid";
import "./styles/App.css";

export default function App() {
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // Fetch Pokémon
  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=12")
      .then(res => res.json())
      .then(data => {
        const promises = data.results.map(pokemon =>
          fetch(pokemon.url).then(res => res.json())
        );
        return Promise.all(promises);
      })
      .then(pokemonData => {
        setCards(
          pokemonData.map(p => ({
            id: p.id,
            name: p.name,
            image: p.sprites.other["official-artwork"].front_default
          }))
        );
      });
  }, []);

  // Shuffle on mount
  useEffect(() => {
    shuffleCards();
  }, []);

  function shuffleCards() {
    setCards(prev =>
      [...prev].sort(() => Math.random() - 0.5)
    );
  }

  function handleCardClick(id) {
    if (clickedIds.includes(id)) {
      setScore(0);
      setClickedIds([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClickedIds([...clickedIds, id]);
      setBestScore(Math.max(bestScore, newScore));
    }
    shuffleCards();
  }

  return (
    <>
      <Header score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardClick} />
    </>
  );
}
