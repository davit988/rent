import "./Header.css";

function Header(props) {
  return (
    <header>
      <div className="container">
        <div className="header">
          <div className="head">
            <div className="leftHeader">
              <div className="headText">
                <h1>Discover Your Dream Property with Estatein</h1>
                <p>
                  Your journey to finding the perfect property begins here.
                  Explore our listings to find the home that matches your
                  dreams.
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
            <div className="rightHeader">
              <img src="./src/assets/Photo/Container.png" alt="" />
            </div>
            <div className="dream">
              <img src="./src/assets/Photo/Sub Container.png" alt="" />
            </div>
          </div>
          <div className="headEnd">
            {props.head.map((elm) => {
              return (
                <div className="headd">
                  <img src={elm.png} alt="" />
                  <div className="arrow">
                    <img src={elm.arrow} alt="" width="100%" />
                  </div>
                  <p>{elm.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
