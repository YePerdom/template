import User from "./user.model";
import Customer from "./customer.model";
import Address from "./address.model";
import Storehouse from "./storehouse.model";
import Product from "./product.model";
import Order from "./order.model";
import OrderDetail from "./orderDetail.model";
import Stock from "./stock.model";

export const associations = () => {
    Customer.hasMany(Address, { foreignKey: "customer_id", as: "addresses" });
    Address.belongsTo(Customer, { foreignKey: "customer_id", as: "customer" });

    Customer.hasMany(Order, { foreignKey: "customer_id", as: "orders" });
    Order.belongsTo(Customer, { foreignKey: "customer_id", as: "customer" });

    Address.hasMany(Order, { foreignKey: "address_id", as: "orders" });
    Order.belongsTo(Address, { foreignKey: "address_id", as: "address" });

    Storehouse.hasMany(Order, { foreignKey: "storehouse_id", as: "orders" });
    Order.belongsTo(Storehouse, { foreignKey: "storehouse_id", as: "storehouse" });

    User.hasMany(Order, { foreignKey: "created_by", as: "createdOrders" });
    Order.belongsTo(User, { foreignKey: "created_by", as: "creator" });

    Storehouse.hasMany(Stock, { foreignKey: "storehouse_id", as: "stocks" });
    Stock.belongsTo(Storehouse, { foreignKey: "storehouse_id", as: "storehouse" });

    Product.hasMany(Stock, { foreignKey: "product_id", as: "stocks" });
    Stock.belongsTo(Product, { foreignKey: "product_id", as: "product" });

    Order.hasMany(OrderDetail, { foreignKey: "order_id", as: "details" });
    OrderDetail.belongsTo(Order, { foreignKey: "order_id", as: "order" });

    Product.hasMany(OrderDetail, { foreignKey: "product_id", as: "orderDetails" });
    OrderDetail.belongsTo(Product, { foreignKey: "product_id", as: "product" });
}
