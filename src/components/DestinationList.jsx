import { useEffect, useState } from "react";
import DestinationCard from "./DestinationCard";
import SearchBar from "./SearchBar";

function DestinationList() {
  const [destinations, setDestinations] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    fetch(
      "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json"
    )
      .then((response) =>
        response.json()
      )
      .then((data) => {
        setDestinations(data);
        setLoading(false);
      })
      .catch(() => {
        setError(
          "Failed to load destinations"
        );
        setLoading(false);
      });
  }, []);

  const filteredDestinations =
    destinations.filter((destination) =>
      destination.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  if (loading) {
    return (
      <h2 className="loading">
        Loading Destinations...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="error">
        {error}
      </h2>
    );
  }

  return (
    <section className="destination-section">
      <h2>Popular Destinations</h2>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {filteredDestinations.length ===
      0 ? (
        <p className="no-result">
          No such destination
        </p>
      ) : (
        <div className="cards-container">
          {filteredDestinations.map(
            (destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            )
          )}
        </div>
      )}
    </section>
  );
}

export default DestinationList;