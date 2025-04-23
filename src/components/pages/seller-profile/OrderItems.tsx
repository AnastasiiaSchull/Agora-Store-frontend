import "@/styles/order.css";
//
interface OrderItemProps {
    data: {
        date: string;
        quantity: number;
        priceAtMoment: number;
        status: string;
        productDTO: {
            name: string;
        };
    }[];
}

const statuses = [
    { status: "Pending", color: "#FFBF0026" },
    { status: "Processing", color: "#7790ED26" },

];
const getStatusColor = (status: string) => {
    return statuses.find((s) => s.status === status)?.color || "#eeeeee";
}
const OrderItems: React.FC<OrderItemProps> = ({ data }) => {
    console.log(data);
    return (
        <div className="item-list-container">

            <div className="order-header">
                <div><strong>Date</strong></div>
                <div><strong>Product</strong></div>
                <div><strong>Status</strong></div>
                <div><strong>Actions</strong></div>
            </div>

            {data.map((item, index) => (
                <div className="order-item" key={index}>
                    <div className="order-date">
                        <span>{item.date}</span>
                    </div>

                    <div className="order-details">
                        <a href="#">{item.productDTO.name}</a>
                        <div className="qty-subtotal">
                            Quantity: {item.quantity}
                            <br />
                            Item subtotal: {item.priceAtMoment}
                        </div>
                    </div>

                    <div className="order-status" style={{ backgroundColor: getStatusColor(item.status) }}>{item.status}</div>

                    <div className="order-actions">
                        <button>Buy Shipping</button>
                        <button>Details</button>
                    </div>
                </div>
            ))}
        </div>

    );
};
export default OrderItems;