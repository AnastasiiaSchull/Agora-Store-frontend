"use client";


interface SaleByCategoryProps {
  data: { name: string; orders: number; revenue: number }[];
 
}
const ShopTable: React.FC<SaleByCategoryProps> = ({ data }) => {
  return (
    <div className="table-container">
      <h2 className="table-title">Shops</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Orders</th>
            <th>Total revenue</th>
          </tr>
        </thead>
        <tbody>
          {data.map((shop, index) => (
            <tr key={index}>
              <td>{shop.name}</td>
              <td>{shop.orders}</td>
              <td>{shop.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShopTable;
