import { Button, Chip, TablePagination } from '@mui/material'
import Checkbox from '@mui/material/Checkbox'
import { Link } from 'react-router-dom'
import React, { useContext } from 'react'
import { FaRegEye } from 'react-icons/fa'
import Progress from '../../Components/ProgressBar'
import { BsTrash2 } from 'react-icons/bs'
import { BiExport } from 'react-icons/bi'
import { AiOutlineEdit } from 'react-icons/ai'
import TooltipMUI from "@mui/material/Tooltip"
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import ImaeCategory from "../../assets/footwear.png"
import SearchBox from '../SearchBox'
import { MyContext } from '../../App'


const label = { inputProps: { "aria-label": "Checkbox demo" } }

const columns = [
    { id: "image", label: "IMAGE", minWidth: 250 },
    { id: "catName", label: "CATEGORY NAME", minWidth: 250 },
    { id: "subCatName", label: " SUB CATEGORY NAME", minWidth: 250 },
    { id: "action", label: "ACTION", minWidth: 100 }

]

const SubCategoryList = () => {
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [page, setPage] = React.useState(0);
    const [categoryFilterVal, setcategoryFilteVal] = React.useState('');

    const context = useContext(MyContext)

    const handleChangeCatFilter = (event) => setcategoryFilteVal(event.target.value);
    const handleChangePage = (event, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    }

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Sub Category List</h2>
                    {/* <p className="text-sm text-gray-500"></p> */}
                </div>
                <div className='flex items-center gap-3'>
                    <Button variant="outlined" startIcon={<BiExport />} className="border-gray-300! text-gray-700!">
                        Export
                    </Button>
                    <Button

                        className="btn-blue"
                        // onClick={() => context.setIsOpenFullScreenPanel(true)}
                        onClick={() => context.setIsOpenFullScreenPanel({
                            open: true,
                            model: "Add New Sub category"
                        })}
                    >
                        Add New Sub category
                    </Button>
                </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
             

                <TableContainer sx={{ maxHeight: 440 }}>
                    <Table stickyHeader aria-label='sticky table'>
                        <TableHead>
                            <TableRow>
                                <TableCell width={60}>
                                    <Checkbox {...label} size="small" />
                                </TableCell>
                                {columns.map((column) => (
                                    <TableCell
                                        width={column.minWidth}
                                        key={column.id}
                                        align={column.align}
                                    >
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {/* Sample Row */}
                            <TableRow >
                                <TableCell padding="checkbox">
                                    <Checkbox size="small" />
                                </TableCell>

                                <TableCell width={100}>
                                    <div className="flex items-center gap-3 w-20 ">
                                       
                                        <div className="img w-full rounded-md overflow-hidden group">
                                            <Link to="/product/45745" className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                                                <img src={ImaeCategory} className="w-full h-full object-cover" alt="Product" />
                                            </Link>

                                        </div>
                                    </div>
                                </TableCell>

                            <TableCell>
                                   <Chip label="Fashion"/>
                                </TableCell>

                                 <TableCell>
                                   
                                   <div className='flex items-center gap-3'>
                                    <Chip label="Men" color="primary"/>
                                    <Chip label="Women" color="primary"/>
                                    <Chip label="Kids" color="primary"/>
                                   </div>
                                </TableCell>

                                <TableCell width={100}>
                                    <div className='flex items-center gap-2'>
                                        <TooltipMUI title="Edit">
                                            <button className="p-2 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-100">
                                                <AiOutlineEdit size={18} />
                                            </button>
                                        </TooltipMUI>

                                        <TooltipMUI title="Delete">
                                            <button className="p-2 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-lg transition-colors border border-transparent hover:border-red-100">
                                                <BsTrash2 size={18} />
                                            </button>
                                        </TooltipMUI>
                                    </div>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                <TablePagination
                    rowsPerPageOptions={[10, 25, 50]}
                    component="div"
                    count={100}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    className="border-t border-gray-100"
                />
            </div>
        </div>
    )
}

export default SubCategoryList;