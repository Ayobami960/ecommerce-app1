import { TablePagination } from '@mui/material'
import Checkbox from '@mui/material/Checkbox'
import { Link } from 'react-router-dom'
import React, { useContext } from 'react'



import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import TableBody from '@mui/material/TableBody'

import {MdOutlineMarkEmailRead, MdPhoneAndroid} from "react-icons/md"
import profile from "../../assets/profile.jpg"
import SearchBox from '../SearchBox'
import { MyContext } from '../../App'


const label = { inputProps: { "aria-label": "Checkbox demo" } }

const columns = [
  { id: "userImg", label: "USER IMAGE", minWidth: 150 },
  { id: "userName", label: "USER NAME", minWidth: 100 },
  { id: "userEmail", label: "USER EMAIL", minWidth: 150 },
  { id: "userPhone", label: "USER PHONE NO", minWidth: 130 },
]

const Users = () => {
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);



  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  }

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
        {/* Filters Area */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className='col w-[40%]'>
          <h2 className="text-xl font-bold text-gray-800">Users List</h2>
          <p className="text-sm text-gray-500">Manage your inventory and sales</p>
        </div>
          <div className='col w-[40%] ml-auto'>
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

                <TableCell style={{ minWidth: columns.minWidth }}>
                  <div className="flex items-center gap-3 w-17.5">
                    <div className="img w-12 h-12 rounded-lg bg-gray-100 overflow-hidden group">
                         <Link to="/product/45745" className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                      <img src={profile} className="w-full group-hover:scale-105 transition-all" alt="Product" />
                   
                    </Link>
                      </div>
               
                  </div>
                </TableCell>

                <TableCell className="text-gray-600" style={{ minWidth: columns.minWidth }}>Join Smith</TableCell>
                <TableCell className="text-gray-600" style={{ minWidth: columns.minWidth }}>
                   <span className='flex items-center gap-2'>
                     <MdOutlineMarkEmailRead/>
                    smith@gmail.com
                   </span>
                    </TableCell>

              
                <TableCell className="text-gray-600">
                    <span className='flex items-center gap-2'>
                     <MdPhoneAndroid/>
                    +2348108790725
                   </span>
                    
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

export default Users;