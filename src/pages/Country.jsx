import { useEffect, useState, useTransition } from "react";
import { getcountryData } from "../api/postApi";
import { Loader } from "../components/Ui/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/Ui/SearchFilter";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    startTransition(async () => {
      const res = await getcountryData();
      setCountries(res.data);
    });
  }, []);
  if (isPending) return <Loader />;
  console.log(search, filter);
  const searchCountry = (Country) => {
    if (search) {
      return Country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return Country;
  };

  const filterRegion = (Country) => {
    if (filter === "All") return Country;
    return Country.region === filter;
  };

  const filterCountries = countries.filter(
    (Country) => searchCountry(Country) && filterRegion(Country)
  );

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />
      <ul className="grid grid-four-cols">
        {filterCountries.map((curCountry, index) => {
          return <CountryCard Country={curCountry} key={index} />;
        })}
      </ul>
    </section>
  );
};
