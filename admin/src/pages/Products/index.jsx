import { Button, TablePagination } from '@mui/material'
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
import profile from "../../assets/profile.jpg"
import SearchBox from '../SearchBox'
import { MyContext } from '../../App'


const label = { inputProps: { "aria-label": "Checkbox demo" } }

const columns = [
  { id: "product", label: "PRODUCT", minWidth: 250 },
  { id: "category", label: "CATEGORY", minWidth: 120 },
  { id: "subcategory", label: "SUB CATEGORY", minWidth: 150 },
  { id: "price", label: "PRICE", minWidth: 100 },
  { id: "sales", label: "SALES", minWidth: 140 },
  { id: "action", label: "ACTION", minWidth: 140 },
]

const Products = () => {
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
          <h2 className="text-xl font-bold text-gray-800">Products</h2>
          <p className="text-sm text-gray-500">Manage your inventory and sales</p>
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
                  model: "Add Product"
                })}
          >
            Add Product
          </Button>
        </div>
      </div>

      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
        {/* Filters Area */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className='w-64'>
            <label className='block font-bold text-[11px] mb-2 uppercase text-gray-400 tracking-wider'>Category By</label>
            <Select
              className='w-full h-10 bg-gray-50'
              value={categoryFilterVal}
              onChange={handleChangeCatFilter}
              displayEmpty
            >
              <MenuItem value=""><em>All Categories</em></MenuItem>
              <MenuItem value={10}>Fashion</MenuItem>
              <MenuItem value={20}>Electronics</MenuItem>
              <MenuItem value={30}>Home Decor</MenuItem>
            </Select>
          </div>
          <div className='w-72'>
            <SearchBox />
          </div>
        </div>

        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" className="bg-gray-50!">
                  <Checkbox {...label} size="small" />
                </TableCell>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    className='bg-gray-50! text-gray-500! font-bold! text-[12px]!'
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {/* Sample Row */}
              <TableRow hover>
                <TableCell padding="checkbox">
                  <Checkbox size="small" />
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-100">
                      <img src={profile} className="w-full h-full object-cover" alt="Product" />
                    </div>
                    <div className="flex flex-col">
                      <Link to="/product/45745" className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                        Women Embroidered Kurta Set
                      </Link>
                      <span className="text-[11px] text-gray-400 font-mono">SKU: VN-9923</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="text-gray-600">Fashion</TableCell>
                <TableCell className="text-gray-600">Women's Wear</TableCell>

                <TableCell>
                  <div className='flex flex-col'>
                    <span className='text-gray-400 line-through text-xs'>$65.00</span>
                    <span className='text-blue-600 font-bold text-sm'>$58.00</span>
                  </div>
                </TableCell>

                <TableCell>
                  <div className='w-full max-w-25'>
                    <div className='flex justify-between items-center mb-1'>
                      <span className='text-xs font-medium text-gray-700'>234 <span className='text-gray-400 font-normal'>Sales</span></span>
                    </div>
                    <Progress value={70} type="success" />
                  </div>
                </TableCell>

                <TableCell >
                  <div className='flex items-center gap-2'>
                    <TooltipMUI title="Edit">
                      <button className="p-2 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-100">
                        <AiOutlineEdit size={18} />
                      </button>
                    </TooltipMUI>
                    <TooltipMUI title="View">
                      <button className="p-2 hover:bg-gray-100 text-gray-500 hover:text-gray-900 rounded-lg transition-colors border border-transparent hover:border-gray-200">
                        <FaRegEye size={18} />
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

export default Products;