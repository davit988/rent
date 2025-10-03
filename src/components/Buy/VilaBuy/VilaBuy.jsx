import "./VilaBuy.css";

function VilaBuy(props) {
  return (
    <div className="vilabuy">
      {props.buy.map((elm) => {
        return (
          <div className="rent">
            <div className="vilaImg">
              <img src={elm.img} alt="" />
            </div>
            <div className="read">
              <h2>{elm.head}</h2>
              <p>{elm.read}</p>
            </div>
            <div className="roomInfo">
              <div className="room">
                <img src={elm.icon1} alt="" />
                <p>{elm.bed}</p>
              </div>
              <div className="room">
                <img src={elm.icon2} alt="" />
                <p>{elm.bath}</p>
              </div>
              <div className="room">
                <img src={elm.icon3} alt="" />
                <p>{elm.vila}</p>
              </div>
            </div>
            <div className="endBuy">
              <div className="price">
                <p>Price</p>
                <p>{elm.price}</p>
              </div>
              <button>View Property Details</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default VilaBuy;
