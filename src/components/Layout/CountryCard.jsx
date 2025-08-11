import { NavLink } from "react-router-dom";

export const CountryCard = ({ Country }) => {
  const { flags, name, population, region, capital } = Country;
  return (
    <li className="countr-card card">
      <div className="container-card bg-whote-box">
        <img src={flags.svg} alt="flg.alt" />
        <div className="couontryInfo">
          <p className="card-title">
            {name.common.length > 10
              ? name.common.slice(0, 10) + "..."
              : name.common}
          </p>
          <p>
            <span className="card-description">Population:</span>
            {population}
          </p>
          <p>
            <span className="crad-description">Region:</span>
            {region}
          </p>
          <p>
            <span className="card-description">Captial:</span>
            {capital[0]}
          </p>
          <NavLink to={`/country/${name.common}`}>
            <button> Read More</button>
          </NavLink>
        </div>
      </div>
    </li>
  );
};
