import LeftHeader from "./LeftHead/LeftHead";
import HeadEnd from "./HeadEnd/HeadEnd";

import "./Header.css";

function Header(props) {
  return (
    <header>
      <div className="container">
        <div className="header">
          <div className="head">
            <LeftHeader info={props.info} />
            <div className="rightHeader">
              <img src="./src/assets/Photo/Container.png" alt="" />
            </div>
            <div className="dream">
              <img src="./src/assets/Photo/Sub Container.png" alt="" />
            </div>
          </div>
          <HeadEnd head={props.head} />
        </div>
      </div>
    </header>
  );
}

export default Header;
