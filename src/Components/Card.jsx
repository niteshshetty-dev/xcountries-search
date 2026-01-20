import "./Card.css";
function Card({ country }) {
  return (
    <div className="countryCard">
      <div className="card-media">
        <img className="card-image" src={country.png} alt={country.common} />
      </div>
      <div className="card-content">
        <span className="card-title">{country.common}</span>
      </div>
    </div>
  );
}

export default Card;
