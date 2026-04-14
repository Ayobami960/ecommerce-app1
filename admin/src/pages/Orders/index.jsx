import React, { useState, useContext } from 'react'
import Badge from "../../Components/Badge"

const AngleDown = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
);
const AngleUp = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
    </svg>
);

const truncate = (str, max = 30) =>
    str?.length > max ? str.slice(0, max) + '…' : str;

const orders = [
    {
        id: '23435044305242q201o03o032o02440',
        paymentId: 'pay_PERE2414344N344344234',
        name: 'John Smith',
        phone: '+2340808790725',
        address: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eligendi. Consectetur sint aspernatur ex, expedita natus similique velit fugit',
        pincode: '120456',
        totalAmount: '₦38,000',
        email: 'smith@gmail.com',
        userId: '4345i23i312324u5322i132123',
        status: 'pending',
        date: 'Oct 24, 2023',
        products: [
            { name: 'Silk Kurta', qty: 1, price: 450, img: 'https://images.unsplash.com/photo-1560157368-956947464d31?auto=format&fit=crop&q=80&w=150' },
        ]
    },
    {
        id: '23435044305242q201o03o032o02441',
        paymentId: 'pay_PERE2414344N344344235',
        name: 'Jane Doe',
        phone: '+2348012345678',
        address: '12 Broad Street, Lagos Island, Lagos State, Nigeria',
        pincode: '100001',
        totalAmount: '₦12,500',
        email: 'jane@gmail.com',
        userId: '9988i23i312324u5322i132999',
        status: 'delivered',
        date: 'Nov 02, 2023',
        products: [
            { name: 'Agbada Set', qty: 2, price: 6250, img: 'https://images.unsplash.com/photo-1560157368-956947464d31?auto=format&fit=crop&q=80&w=150' },
        ]
    },
];

const Orders = () => {
    const [isOpenOrderProduct, setIsOpenOrderProduct] = useState(null);
    const [tooltip, setTooltip] = useState({ visible: false, text: '', x: 0, y: 0 });

    const toggleOrder = (index) => {
        setIsOpenOrderProduct(isOpenOrderProduct === index ? null : index);
    };

    const showTooltip = (e, text) => {
        setTooltip({ visible: true, text, x: e.clientX, y: e.clientY });
    };
    const hideTooltip = () => setTooltip({ ...tooltip, visible: false });

    const columns = [
        { label: '' },
        { label: 'Order ID' },
        { label: 'Payment ID' },
        { label: 'Customer' },
        { label: 'Contact' },
        { label: 'Address' },
        { label: 'Amount' },
        { label: 'Status' },
        { label: 'Date' },
    ];

    return (
        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden">

            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
                    <p className="text-xs text-gray-400 mt-0.5">{orders.length} orders found</p>
                </div>
                <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-3 py-1 rounded-full">
                    Live
                </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-[11px] font-bold text-gray-400 uppercase bg-gray-50 tracking-widest">
                        <tr>
                            {columns.map((col, i) => (
                                <th key={i} className="px-5 py-4 whitespace-nowrap">{col.label}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-50">
                        {orders.map((order, index) => (
                            <React.Fragment key={index}>
                                {/* Main Row */}
                                <tr className={`transition-colors ${isOpenOrderProduct === index ? 'bg-blue-50/40' : 'hover:bg-gray-50/60'}`}>

                                    {/* Expand Toggle */}
                                    <td className="px-5 py-4">
                                        <button
                                            onClick={() => toggleOrder(index)}
                                            title={isOpenOrderProduct === index ? 'Collapse' : 'Expand'}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all 
                                                ${isOpenOrderProduct === index
                                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                                                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                                        >
                                            {isOpenOrderProduct === index ? <AngleUp /> : <AngleDown />}
                                        </button>
                                    </td>

                                    {/* Order ID */}
                                    <td className="px-5 py-4">
                                        <span
                                            className="font-mono text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md cursor-pointer"
                                            onMouseEnter={(e) => showTooltip(e, order.id)}
                                            onMouseLeave={hideTooltip}
                                        >
                                            #{truncate(order.id, 10)}
                                        </span>
                                    </td>

                                    {/* Payment ID */}
                                    <td className="px-5 py-4">
                                        <span
                                            className="font-mono text-[11px] text-gray-500 bg-gray-100 px-2 py-1 rounded-md cursor-pointer"
                                            onMouseEnter={(e) => showTooltip(e, order.paymentId)}
                                            onMouseLeave={hideTooltip}
                                        >
                                            {truncate(order.paymentId, 12)}
                                        </span>
                                    </td>

                                    {/* Customer */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                                {order.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800 text-[13px] whitespace-nowrap">{order.name}</p>
                                                <p className="text-[11px] text-gray-400">{order.email}</p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Contact */}
                                    <td className="px-5 py-4 text-gray-600 text-[12px] whitespace-nowrap">{order.phone}</td>

                                    {/* Address */}
                                    <td className="px-5 py-4 max-w-[160px]">
                                        <p
                                            className="text-gray-500 text-[12px] truncate cursor-pointer"
                                            title={order.address}
                                        >
                                            {order.address}
                                        </p>
                                    </td>

                                    {/* Amount */}
                                    <td className="px-5 py-4">
                                        <span className="font-bold text-gray-800 text-[13px]">{order.totalAmount}</span>
                                    </td>

                                    {/* Status */}
                                    <td className="px-5 py-4">
                                        <Badge status={order.status} />
                                    </td>

                                    {/* Date */}
                                    <td className="px-5 py-4 text-gray-400 text-[12px] whitespace-nowrap">{order.date}</td>
                                </tr>

                                {/* Expanded Products Row */}
                                {isOpenOrderProduct === index && (
                                    <tr>
                                        <td colSpan={columns.length} className="bg-blue-50/20 px-8 py-5">
                                            <div className="bg-white border border-blue-100 rounded-xl overflow-hidden shadow-sm">
                                                <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                                                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                                        Order Items — {order.products.length} product(s)
                                                    </p>
                                                </div>
                                                <table className="w-full text-xs">
                                                    <thead>
                                                        <tr className="text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                                                            <th className="px-5 py-3 text-left">Product</th>
                                                            <th className="px-5 py-3 text-center">Qty</th>
                                                            <th className="px-5 py-3 text-right">Unit Price</th>
                                                            <th className="px-5 py-3 text-right">Subtotal</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-gray-50">
                                                        {order.products.map((product, pIdx) => (
                                                            <tr key={pIdx} className="hover:bg-gray-50/50 transition-colors">
                                                                <td className="px-5 py-3 flex items-center gap-3">
                                                                    <img
                                                                        src={product.img}
                                                                        className="w-10 h-10 rounded-lg object-cover border border-gray-100"
                                                                        alt={product.name}
                                                                    />
                                                                    <span className="font-semibold text-gray-700">{product.name}</span>
                                                                </td>
                                                                <td className="px-5 py-3 text-center text-gray-600">
                                                                    <span className="bg-gray-100 px-2.5 py-0.5 rounded-full font-bold">{product.qty}</span>
                                                                </td>
                                                                <td className="px-5 py-3 text-right text-gray-500">${product.price.toFixed(2)}</td>
                                                                <td className="px-5 py-3 text-right font-bold text-gray-800">
                                                                    ${(product.price * product.qty).toFixed(2)}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                    <tfoot className="bg-gray-50">
                                                        <tr>
                                                            <td colSpan={3} className="px-5 py-3 text-right text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                                                Total
                                                            </td>
                                                            <td className="px-5 py-3 text-right font-bold text-blue-600 text-sm">
                                                                ${order.products.reduce((acc, p) => acc + p.price * p.qty, 0).toFixed(2)}
                                                            </td>
                                                        </tr>
                                                    </tfoot>
                                                </table>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Tooltip */}
            {tooltip.visible && (
                <div
                    className="fixed z-50 bg-gray-900 text-white text-[11px] font-mono px-3 py-1.5 rounded-lg shadow-xl pointer-events-none max-w-xs break-all"
                    style={{ top: tooltip.y + 14, left: tooltip.x + 10 }}
                >
                    {tooltip.text}
                </div>
            )}
        </div>
    );
};

export default Orders;