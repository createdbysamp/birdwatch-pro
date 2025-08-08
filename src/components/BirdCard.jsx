function BirdCard({ bird, onMarkAsWatched, onDeleteBird }) {
  return (
    <div
      className="bird-card"
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <img src={bird.image} alt={bird.type} />
      <h3>
        {bird.type} {bird.watched ? "(Watched)" : "(UnWatched)"}
      </h3>
      <p>{bird.description}</p>
      {
        <button
          onClick={() => {
            onMarkAsWatched(bird.id);
          }}
          className={`btn ${
            bird.watched ? "btn-danger" : "btn-outline-warning"
          }`}
        >
          {bird.watched ? "Mark as Unwatched" : "Mark as Watched"}
        </button>
      }
      <button
        style={{ backgroundColor: "transparent", border: "none" }}
        onClick={() => onDeleteBird(bird.id)}
      >
        🚮
      </button>
    </div>
  );
}

export default BirdCard;
