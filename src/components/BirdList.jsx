import { useState } from "react";

import { birdData as initialBirdData } from "../data/birdData";
import BirdCard from "./BirdCard";

function BirdList() {
  // setting up future delete variable
  const [birdList, setBirdList] = useState(initialBirdData);

  // state to control our filter
  const [showOnlyWatched, setShowOnlyWatched] = useState(false);
  // toggle watched function logic

  const handleMarkAsWatched = (idToMark) => {
    setBirdList((prevList) => {
      return prevList.map((bird) =>
        bird.id === idToMark ? { ...bird, watched: !bird.watched } : bird
      );
    });
  };

  const displayedBirds = showOnlyWatched
    ? birdList.filter((bird) => bird.watched === true)
    : birdList;

  const handleDeleteBird = (idToDelete) => {
    setBirdList((prevList) =>
      prevList.filter((bird) => bird.id !== idToDelete)
    );
  };

  return (
    <div>
      <h1>BirdWatch Pro</h1>
      <button
        onClick={() => setShowOnlyWatched(!showOnlyWatched)}
        className="btn btn-success"
      >
        {showOnlyWatched ? "Show Watched Birds" : "Show All Birds"}
      </button>

      <div className="bird-grid">
        {" "}
        {displayedBirds.map((bird) => (
          <BirdCard
            key={bird.id}
            bird={bird}
            onMarkAsWatched={handleMarkAsWatched}
            onDeleteBird={handleDeleteBird}
          />
        ))}
      </div>
    </div>
  );
}

export default BirdList;
