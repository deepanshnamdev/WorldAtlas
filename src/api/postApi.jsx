import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

//http get method

export const getcountryData = () => {
  return api.get("/all?fields=name,region,capital,flags,population");
};

//HTTP get method for the individual country name

export const getCountryIndData = (name) => {
  return api.get(
    `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};
