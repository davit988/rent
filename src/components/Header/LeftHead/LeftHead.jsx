import "./LeftHead.css";

function LeftHeader(props) {
  return (
    <div className="leftHeader">
      <div className="headText">
        <h1>Discover Your Dream Property with Estatein</h1>
        <p>
          Your journey to finding the perfect property begins here. Explore our
          listings to find the home that matches your dreams.
        </p>
      </div>
      <div className="browse">
        <button className="buttLearn">Learn More</button>
        <button className="butt">Browse Properties</button>
      </div>
      <div className="headerInfo">
        {props.info.map((elm) => {
          return (
            <div className="info">
              <h3>{elm.num}</h3>
              <p>{elm.info}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LeftHeader;
