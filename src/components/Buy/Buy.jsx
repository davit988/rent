import "./Buy.css";
import VilaBuy from "./VilaBuy/Vilabuy";

function Buy(props) {
  return (
    <section>
      <div className="container">
        <div className="buy">
          <div className="properties">
            <div className="prop">
              <h2>Featured Properties</h2>
              <p>
                Explore our handpicked selection of featured properties. Each
                listing offers a glimpse into exceptional homes and investments
                available through Estatein. Click "View Details" for more
                information.
              </p>
            </div>
            <button>View All Properties</button>
          </div>
          <VilaBuy buy={props.buy} />
        </div>
      </div>
    </section>
  );
}

export default Buy;
