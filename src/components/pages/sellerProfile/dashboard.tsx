import "@/styles/profile.css";
import { useTranslations } from "next-intl";
import WeeklySales from "./weeklySales";
import SaleByCategory from "./saleByCategory";

function Dashboard() {
  const locale = useTranslations("AdminBusiness");

  return (
    <div>
      <div className="main-div">
        <div className="left-section">{/* Here will be the menu */}</div>
        <div className="right-section">
          <h1>{locale("DASHBOARD")}</h1>

          <div className="upper-info">
            <div className="child-of-upper-info">
              <label>Total sales</label>
              <h2>201</h2>
            </div>
            <div className="child-of-upper-info">
              <label>Total users</label>
              <h2>23</h2>
            </div>
            <div className="child-of-upper-info">
              <label>Total orders</label>
              <h2>502</h2>
            </div>
            <div className="child-of-upper-info">
              <label>Total revenue</label>
              <h2>5000</h2>
            </div>
            <div className="child-of-upper-info">
              <label>Rating</label>
              <h2>5</h2>
            </div>
          </div>
          <div className="charts">
            <WeeklySales />
            <SaleByCategory />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
