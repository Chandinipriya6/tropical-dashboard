function DestinationCard({ destination }) {
  return (
    <div className="card">

      <div className="card-image">
        <img
          src={destination.image}
          alt={destination.name}
        />

        <span className="badge">
          {destination.badge}
        </span>
      </div>

      <div className="card-content">
        <h3>{destination.name}</h3>

        <p>{destination.location}</p>

        <p className="rating">
          ⭐ {destination.rating}
        </p>
      </div>

    </div>
  );
}

export default DestinationCard;