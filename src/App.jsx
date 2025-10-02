
import Nav from "./components/Nav/Nav";
import Header from "./components/Header/Header";

import "./App.css";

function App(props) {

  return (
    <>
      <Nav nav={props.nav}/>
      <Header info={props.info} head={props.head}/>
    </>
  );
}

export default App;
