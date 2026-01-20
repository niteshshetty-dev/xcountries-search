import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Components/Card";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredCountries, setFilteredCountries] = useState([]);

  const getCountries = async () => {
    try {
      const response = await axios.get(
        "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries",
      );
      setCountries(response.data);
      setFilteredCountries(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getCountries();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === "") {
        setFilteredCountries(countries);
        return;
      }
      const filteredCountries = countries.filter((country) =>
        country.common.toLowerCase().includes(search.toLowerCase()),
      );
      setFilteredCountries(filteredCountries);
    }, 500);

    return () => clearTimeout(timer);
  }, [search, countries]);

  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="card-container">
        {filteredCountries.map((country, i) => (
          <Card key={`${country.common}${i}`} country={country} />
        ))}
      </div>
    </>
  );
}

export default App;
