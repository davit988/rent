import "./Nav.css";

function Nav(props) {
  return (
    <nav>
      <div className="container">
        <div className="nav">
          <div className="navLeft">
            <img src="./src/assets/Photo/Logo (2).png" alt="" />
          </div>
          <div className="navMidle">
            <ul>
              {props.nav.map((elm) => {
                return <li>{elm}</li>;
              })}
            </ul>
          </div>
          <div className="navRight">
            <button>Contact Us</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
