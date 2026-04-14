
import React, { useState, PureComponent, useContext } from 'react'
import Dashboadboxes from '../../Components/DashboadBoxes'
import Illustration from "../../assets/illustration.jpg"
import { FaPlus, FaRegEye } from 'react-icons/fa'
import Button from "@mui/material/Button"
import profile from "../../assets/profile.jpg"
import { FaAngleDown } from 'react-icons/fa'

import { FaAngleUp } from "react-icons/fa6"
// import Badge from '../../Components/Badge'
import Checkbox from '@mui/material/Checkbox'
import { Link } from 'react-router-dom'

import Progress from '../../Components/ProgressBar'
import { BsTrash2 } from 'react-icons/bs'
import { BiExport } from 'react-icons/bi'
import { AiOutlineEdit } from 'react-icons/ai'
import TooltipMUI from "@mui/material/Tooltip"
import Pagination from '@mui/material/Pagination'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'
import TablePagination from '@mui/material/TablePagination'
import Badge from "../../Components/Badge";
import MenuItem from '@mui/material/MenuItem';

import Select from '@mui/material/Select';

import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { MyContext } from '../../App'


const columns = [
    { id: "product", label: "Product", minWidth: 220 },
    { id: "category", label: "Category", minWidth: 140 },
    { id: "subcategory", label: "Sub Category", minWidth: 160 },
    { id: "price", label: "Price", minWidth: 140 },
    { id: "sales", label: "Sales", minWidth: 140 },
    { id: "action", label: "Actions", minWidth: 140 },
];


function createData(name, code, population, size) {
    const density = population / size;
    return { name, code, population, size, density };
}






// Inline SVGs for professional look
const PlusIcon = () => (
    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
);
const AngleDown = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
);
const AngleUp = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
);

const Dashboard = () => {
    const [isOpenOrderProduct, setIsOpenOrderProduct] = useState(null);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [categoryFilterVal, setcategoryFilteVal] = React.useState('');
    const [chart1Data] = useState([
        { name: 'JAN', TotalSales: 4000, TotalUsers: 2400, amt: 2400 },
        { name: 'FEB', TotalSales: 3000, TotalUsers: 1398, amt: 2210 },
        { name: 'MAR', TotalSales: 2000, TotalUsers: 9800, amt: 2290 },
        { name: 'APR', TotalSales: 2780, TotalUsers: 3908, amt: 2000 },
        { name: 'MAY', TotalSales: 1890, TotalUsers: 4800, amt: 2181 },
        { name: 'JUN', TotalSales: 2390, TotalUsers: 3800, amt: 2500 },
        { name: 'JUL', TotalSales: 3490, TotalUsers: 4300, amt: 2100 },
        { name: 'AUG', TotalSales: 3490, TotalUsers: 2400, amt: 2100 },
        { name: 'SEP', TotalSales: 3490, TotalUsers: 4900, amt: 2100 },
        { name: 'OCT', TotalSales: 3490, TotalUsers: 6520, amt: 2100 },
        { name: 'NOV', TotalSales: 3490, TotalUsers: 2300, amt: 2100 },
        { name: 'DEC', TotalSales: 3490, TotalUsers: 1300, amt: 2100 },


    ]);

    const handleChangeCatFilter = (event) => {
        setcategoryFilteVal(event.target.value)
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    }


    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    }
    const profileImg = "https://images.unsplash.com/photo-1560157368-956947464d31?auto=format&fit=crop&q=80&w=150";
    const toggleOrder = (index) => {
        setIsOpenOrderProduct(isOpenOrderProduct === index ? null : index);
    };
    const context = useContext(MyContext)

    return (
        <div className="p-6 bg-[#f8f9fa] min-h-screen">
            {/* Hero Section */}
            <div className="w-full p-8 bg-white border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8 mb-8 justify-between rounded-2xl relative overflow-hidden">
                <div className="z-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                        Good Morning, <br /> <span className="text-blue-600">Cameron</span>
                    </h1>
                    <p className="text-gray-500 max-w-md mb-6 leading-relaxed">
                        Here's what is happening with your store today. You have <span className="font-bold text-gray-800">12 new orders</span> and 2 customer inquiries.
                    </p>
                    <Button

                        className="btn-blue capitalize!"
                        disableElevation
                        onClick={() => context.setIsOpenFullScreenPanel({
                            open: true,
                            model: "Add Product"
                        })}
                    >
                        <PlusIcon /> Add Product
                    </Button>
                </div>

                <img src={Illustration} className="w-64 md:w-75 object-contain" alt="Stats" />
                {/* <div className="absolute -top-12.5 -left-12.5 w-48 h-48 bg-blue-50 rounded-full opacity-30"></div> */}
            </div>

            <Dashboadboxes />

            {/* Products Table Card */}
            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden mb-8">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
                    <h2 className="text-lg font-bold text-gray-800">Products</h2>
                </div>

                <div className="flex items-center w-full pl-5 justify-between pr-5">
                    <div className='col w-[20%]'>

                        <h4 className='font-semibold text-[13px] mb-3 uppercase'>Category by</h4>
                        <Select
                            className='w-full'
                            size="size"
                            labelId="demo-simple-select-standard-label"
                            id="demo-simple-select-standard"
                            value={categoryFilterVal}
                            onChange={handleChangeCatFilter}
                            label="Category"
                        >
                            <MenuItem value="">
                                <em>None</em>
                            </MenuItem>
                            <MenuItem value={10}>Men</MenuItem>
                            <MenuItem value={20}>Women</MenuItem>
                            <MenuItem value={30}>Kids</MenuItem>
                        </Select>
                    </div>

                    <div className='col w-[25%] ml-auto flex items-center gap-3'>
                        <Button className='btn bg-green-600! text-white! btn-sm flex items-center gap-1'><BiExport /> Export</Button>
                        <Button className='btn-blue  text-white! btn-sm'>Add Product</Button>

                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-[11px] font-bold text-gray-400 uppercase bg-gray-50 tracking-widest">
                            <tr>
                                <th className="px-6 py-3 pr-0 w-10"><Checkbox size="small" /></th>
                                <th className="px-2 py-3">Product </th>
                                <th className="px-6 py-3">Category</th>
                                <th className="px-6 py-3">Sub Category</th>
                                <th className="px-6 py-3">Price</th>
                                <th className="px-6 py-3">Rating</th>

                                <th className="px-6 py-3 ">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 pr-2 py-4">
                                    <div className='w-15'>
                                        <Checkbox size="small" />
                                    </div>
                                </td>
                                <td className="px-0 py-4">
                                    <div className="flex items-center gap-4 w-75">
                                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden group shrink-0">
                                            <Link to="/product/45745">
                                                <img src={profile} className="w-full h-full object-cover group-hover:scale-105 transition-all" alt="Product" />
                                            </Link>
                                        </div>
                                        <div className="max-w-62.5">
                                            <h3 className="font-bold text-gray-800 truncate">
                                                <Link to="/product/45745">
                                                    Women Embroidered Kurta Set
                                                </Link>
                                            </h3>
                                            <p className="text-[11px] text-gray-400">SKU: VN-9923</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-600">Electronics</td>
                                <td className="px-6 py-4 font-medium text-gray-600">Women</td>
                                <td className="px-6 py-4 font-bold text-gray-900">
                                    <div className='flex  gap-4 flex-col'>
                                        <span className='oldPrice line-through leading-3 text-gray-500 text-[15px] font-medium'>
                                            $58.00
                                        </span>
                                        <span className='price text-blue-500 text-[15px] font-semibold'>
                                            $58.00
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6! py-2! ">
                                    <p className='text-[14px] w-25'>
                                        <span className='font-semibold'>234</span> sale
                                    </p>
                                    <Progress value={40} type="warning" />
                                </td>


                                <td className='px-6 py-2'>
                                    <div className='flex items-center gap-4'>
                                        <TooltipMUI title="Edit Product" placement='top-start'>
                                            <Button className='w-8.75! h-8.75  bg-[#f1f1f1 border! border-[ragba(0,0,0,0.4)]!
                                         rounded-full! hover:bg-[#ccc]! min-w-8.75!' style={{ minWidth: '35px' }}>
                                                <AiOutlineEdit className="text-[rgba(0,0,0,0.7)] text-[18px]" />
                                            </Button>
                                        </TooltipMUI>
                                        <TooltipMUI title="View Product" placement='top-start'>
                                            <Button className='w-8.75! h-8.75  bg-[#f1f1f1 border! border-[ragba(0,0,0,0.4)]!
                                          rounded-full! hover:bg-[#ccc]! min-w-8.75!' style={{ minWidth: '35px' }}>
                                                <FaRegEye className="text-[rgba(0,0,0,0.7)] text-[18px]" />
                                            </Button>
                                        </TooltipMUI>
                                        <TooltipMUI title="Remove Product" placement='top-start'>
                                            <Button className='w-8.75! h-8.75 bg-[#f1f1f1 border! border-[ragba(0,0,0,0.4)]!
                                         rounded-full! hover:bg-[#ccc]! min-w-8.75!' style={{ minWidth: '35px' }}>
                                                <BsTrash2 className="text-[rgba(0,0,0,0.7)] text-[18px]" />
                                            </Button>
                                        </TooltipMUI>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className='flex items-center justify-end mt-4 mb-4'>
                    <Pagination count={10} color="primary" />
                </div>
            </div>



            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl overflow-hidden mb-8">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
                    <h2 className="text-lg font-bold text-gray-800">Top Products <span>Material Ui Table</span></h2>
                    {/* <Button size="small" className="text-blue-600! font-bold!">View All</Button> */}
                </div>

                <div className="flex items-center w-full pl-5 justify-between pr-5">
                    <div className='col w-[20%]'>

                        <h4 className='font-semibold text-[13px] mb-3 uppercase'>Category by</h4>
                        <Select
                            className='w-full'
                            size="size"
                            labelId="demo-simple-select-standard-label"
                            id="demo-simple-select-standard"
                            value={categoryFilterVal}
                            onChange={handleChangeCatFilter}
                            label="Category"
                        >
                            <MenuItem value="">
                                <em>None</em>
                            </MenuItem>
                            <MenuItem value={10}>Men</MenuItem>
                            <MenuItem value={20}>Women</MenuItem>
                            <MenuItem value={30}>Kids</MenuItem>
                        </Select>
                    </div>

                    <div className='col w-[25%] ml-auto flex items-center gap-3'>
                        <Button className='btn bg-green-600! text-white! btn-sm flex items-center gap-1'><BiExport /> Export</Button>
                        <Button className='btn-blue  text-white! btn-sm'>Add Product</Button>

                    </div>
                </div>
                <br />
                {/* TABLE */}
                <TableContainer sx={{ maxHeight: 450 }}>
                    <Table className='text-sm!' stickyHeader aria-label="sticky table">
                        <TableHead>
                            <TableRow>
                                <TableCell >
                                    <Checkbox size="small"  />
                                </TableCell>
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.id}
                                        align={column.align}
                                        className='text-[11px]! uppercase'
                                        style={{ minWidth: column.minWidth }}
                                    >
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        {/* BODY */}
                        <TableBody>
                            <TableRow hover className="transition">

                                {/* CHECKBOX */}
                                <TableCell padding="checkbox">
                                    <Checkbox size="small" />
                                </TableCell>

                                {/* PRODUCT */}
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden  bg-gray-100">
                                            <img
                                                src={profile}
                                                className="w-full h-full object-cover"
                                                alt="product"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium text-gray-800">
                                                Women Embroidered Kurta Set
                                            </p>
                                            <span className="text-xs text-gray-400">
                                                SKU: VN-9923
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* CATEGORY */}
                                <TableCell>
                                    <span className="text-sm text-gray-600">Electronics</span>
                                </TableCell>

                                {/* SUBCATEGORY */}
                                <TableCell>
                                    <span className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-md">
                                        Women
                                    </span>
                                </TableCell>

                                {/* PRICE */}
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-xs line-through text-gray-400">
                                            $70.00
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">
                                            $58.00
                                        </span>
                                    </div>
                                </TableCell>

                                {/* SALES */}
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm text-gray-700">
                                            234 sales
                                        </span>

                                        <div className="w-full bg-gray-100 h-1.5 rounded-full">
                                            <div className="bg-green-500 h-1.5 rounded-full w-[40%]" />
                                        </div>
                                    </div>
                                </TableCell>

                                {/* ACTIONS */}
                                <TableCell>
                                    <div className="flex items-center gap-2">

                                        <TooltipMUI title="Edit">
                                            <Button className="w-8 h-8 min-w-0 rounded-lg bg-gray-100 hover:bg-gray-200">
                                                <AiOutlineEdit className="text-gray-600 text-[16px]" />
                                            </Button>
                                        </TooltipMUI>

                                        <TooltipMUI title="View">
                                            <Button className="w-8 h-8 min-w-0 rounded-lg bg-gray-100 hover:bg-gray-200">
                                                <FaRegEye className="text-gray-600 text-[16px]" />
                                            </Button>
                                        </TooltipMUI>

                                        <TooltipMUI title="Delete">
                                            <Button className="w-8 h-8 min-w-0 rounded-lg bg-red-50 hover:bg-red-100">
                                                <BsTrash2 className="text-red-500 text-[16px]" />
                                            </Button>
                                        </TooltipMUI>

                                    </div>
                                </TableCell>

                            </TableRow>
                        </TableBody>

                    </Table>
                </TableContainer>

                {/* PAGINATION */}
                <div className="border-t">
                    <TablePagination
                        rowsPerPageOptions={[10, 25, 100]}
                        component="div"
                        count={columns.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </div>

            </div>

            {/* Recent Orders Card */}
           <div className="bg-white shadow-md border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-white">
                <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="text-[11px] font-bold text-gray-500 uppercase bg-gray-50/80 tracking-wider border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 w-10"></th>
                            <th className="px-4 py-4">Order ID</th>
                            <th className="px-4 py-4">Payment ID</th>
                            <th className="px-4 py-4">Name</th>
                            <th className="px-4 py-4">Phone</th>
                            <th className="px-4 py-4 min-w-50">Address</th>
                            <th className="px-4 py-4">Pincode</th>
                            <th className="px-4 py-4 text-right">Total Amount</th>
                            <th className="px-4 py-4">Email</th>
                            <th className="px-4 py-4 text-center">User ID</th>
                            <th className="px-4 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {[0, 1].map((index) => (
                            <React.Fragment key={index}>
                                <tr className={`hover:bg-gray-50/50 transition-colors ${isOpenOrderProduct === index ? 'bg-blue-50/40' : ''}`}>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => toggleOrder(index)}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all ${
                                                isOpenOrderProduct === index 
                                                ? 'bg-blue-600 border-blue-600 text-white' 
                                                : 'bg-white border-gray-200 text-gray-400 hover:text-gray-600'
                                            }`}
                                        >
                                            {isOpenOrderProduct === index ? <AngleUp /> : <AngleDown />}
                                        </button>
                                    </td>
                                    
                                    {/* IDs: Using truncate to keep them from breaking the layout */}
                                    <td className="px-4 py-4 font-mono text-xs font-semibold text-blue-600 max-w-30 truncate" title="23435044305242q201o03o032o0244">
                                        ...0244{index}
                                    </td>
                                    <td className="px-4 py-4 font-mono text-[11px] text-gray-500 max-w-30 truncate">
                                        pay_PERE241423242425543
                                    </td>
                                    
                                    <td className="px-4 py-4 font-semibold text-gray-900">John Smith</td>
                                    <td className="px-4 py-4 text-gray-700">+234 808 790 725</td>
                                    
                                    {/* Address: Using line-clamp to keep row height consistent */}
                                    <td className="px-4 py-4 max-w-62.5">
                                        <p className="whitespace-normal text-xs text-gray-600 line-clamp-1 hover:line-clamp-none transition-all cursor-default">
                                            Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eligendi.
                                        </p>
                                    </td>
                                    
                                    <td className="px-4 py-4 text-gray-700 font-medium">120456</td>
                                    
                                    <td className="px-4 py-4 text-right font-bold text-gray-900">
                                        ₦38,000
                                    </td>
                                    
                                    <td className="px-4 py-4 text-gray-600">smith@gmail.com</td>
                                    
                                    <td className="px-4 py-4 text-center">
                                        <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-[10px] font-mono">
                                            UID-4345...
                                        </span>
                                    </td>
                                    
                                    <td className="px-4 py-4">
                                        <Badge status="pending" />
                                    </td>
                                    
                                    <td className="px-6 py-4 text-right text-gray-500 font-medium">
                                        Oct 24, 2023
                                    </td>
                                </tr>

                                {isOpenOrderProduct === index && (
                                    <tr>
                                        {/* CRITICAL: colSpan must match the number of <th> tags (12) */}
                                        <td colSpan={12} className="bg-gray-50/50 px-8 py-6">
                                            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                                                <table className="w-full text-xs">
                                                    <thead className="bg-gray-50 text-gray-500 font-bold border-b">
                                                        <tr>
                                                            <th className="px-6 py-3 text-left uppercase tracking-wider">Product Info</th>
                                                            <th className="px-6 py-3 text-center w-24">Qty</th>
                                                            <th className="px-6 py-3 text-right w-32">Price</th>
                                                            <th className="px-6 py-3 text-right w-32 uppercase tracking-wider">Subtotal</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-gray-100">
                                                        <tr>
                                                            <td className="px-6 py-4 flex items-center gap-4">
                                                                <img src={profileImg} className="w-12 h-12 rounded-lg border border-gray-200 object-cover" alt="product" />
                                                                <div>
                                                                    <p className="font-bold text-gray-800 text-sm">Silk Kurta</p>
                                                                    <p className="text-gray-400 mt-0.5">Premium Collection</p>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 text-center font-semibold text-gray-700">01</td>
                                                            <td className="px-6 py-4 text-right text-gray-600">₦38,000.00</td>
                                                            <td className="px-6 py-4 text-right font-bold text-blue-600 text-sm">₦38,000.00</td>
                                                        </tr>
                                                    </tbody>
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
        </div>

            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-4 overflow-hidden mt-10 w-full ">
                <div className="flex items-center justify-between px-6 py-5 pb-0">
                    <h2 className='text-[18px] font-semibold'>Repeat Customer Rate</h2>

                </div>

                <div className='flex items-center gap-5 px-6 py-5 pt-0 pb-5'>
                    <span className='flex items-center gap-1 text-[15px]'>
                        <span className='block w-2.5 h-2.5
                         rounded-full bg-green-600'></span>
                        <span>Total Users</span>
                    </span>

                    <span className='flex items-center gap-1 text-[15px]'>
                        <span className='block w-2.5 h-2.5
                         rounded-full bg-blue-600'></span>
                        <span>Total Sales</span>
                    </span>
                </div>

                <div style={{ width: '100%', height: 600 }}>
                    {/* ResponsiveContainer is necessary for fluid widths */}
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={chart1Data}
                            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="none" />
                            <XAxis
                                dataKey="name"
                                tick={{ fill: '#888' }}
                                fontSize={12}
                            />
                            <YAxis
                                tick={{ fill: '#888' }}
                                fontSize={12}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    borderRadius: '8px',
                                    border: '1px solid #eee',
                                }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="TotalSales"
                                stroke="#8884d8" // Replaced CSS variables with hex for testing
                                strokeWidth={2}
                                dot={{ r: 4 }}
                                activeDot={{ r: 8 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="TotalUsers"
                                stroke="#82ca9d"
                                strokeWidth={2}
                                dot={{ r: 4 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;