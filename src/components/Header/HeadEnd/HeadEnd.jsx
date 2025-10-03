import "./HeadEnd.css";

function HeadEnd(props) {
  return (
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
  );
}

export default HeadEnd;
