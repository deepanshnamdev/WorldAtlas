import { FaAngleDoubleRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the World, One Country at a time
          </h1>
          <p className="paragraph">
            Discover the history, culture and beauty of every nation. Sort ,
            search and filter through countries to find the details you need
          </p>
          <button className="btn btn-darken btn-inline bg-white-box">
            <NavLink to={"/country"}>
              <b>
                Start Exploring <FaAngleDoubleRight />
              </b>
            </NavLink>
          </button>
        </div>
        <div className="hero-image">
          <img
            src="/images/worldimg.png"
            alt="world beauty"
            className="banner-image"
          />
        </div>
      </div>
    </main>
  );
};
