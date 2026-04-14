import React, { useContext } from 'react';
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import { MyContext } from '../../App';
import { AiOutlineMenuFold, AiOutlineMenuUnfold } from 'react-icons/ai';

// Replacement for RiMenu2Line
const MenuIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 11H15V13H3V11ZM3 18H21V20H3V18ZM3 4H21V6H3V4Z"></path>
    </svg>
);

// Replacement for FaRegBell
const BellIcon = () => (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
);

// Replacement for FaRegUser
const UserIcon = () => (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

// Replacement for IoMdLogOut
const LogoutIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M160 240h160V128l192 128-192 128V272H160v-32zM80 64h128V32H80C35.8 32 0 67.8 0 112v288c0 44.2 35.8 80 80 80h128v-32H80c-26.5 0-48-21.5-48-48V112c0-26.5 21.5-48 48-48z"></path>
    </svg>
);

const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: '0 4px',
    },
}));

const Header = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMyAcc = Boolean(anchorEl);

     const context = useContext(MyContext)

     if (!context) {
        return null; 
    }

    const handleClickMyAcc = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMyAcc = () => {
        setAnchorEl(null);
    };

   

    const profileImg = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150";

    return (
        <header className={`w-full h-auto py-2! ${context.isSidebarOpen===true ? 'pl-90' : 'pl-5'}
        shadow-sm pr-7! bg-white flex items-center justify-between`}>
            <div className='part1'>
                <Button 
                className='w-10! h-10! rounded-full! min-w-10! text-[rgba(0,0,0,0.8)]'
               onClick={()=>context.setIsSidebarOpen(!context.isSidebarOpen)}
                >
                  {
                    context.isSidebarOpen===true ? 
                    <AiOutlineMenuFold className='text-[18px] text-[rgba(0,0,0,0.8)]'/>
                    : 
                    <AiOutlineMenuUnfold className='text-[18px] text-[rgba(0,0,0,0.8)]'/>
                  }
                        
                    
                </Button>
            </div>

            <div className='part2 w-[40%] flex items-center justify-end gap-5'>
                <IconButton aria-label="notifications">
                    <StyledBadge badgeContent={4} color="secondary">
                        <BellIcon />
                    </StyledBadge>
                </IconButton>

                {
                    context.isLogin === true ? 
                    <div className='relative'>
                    <div
                        className='rounded-full w-10 h-10 overflow-hidden cursor-pointer border border-gray-200'
                        onClick={handleClickMyAcc}
                    >
                        <img 
                            src={profileImg} 
                            className='w-full h-full object-cover' 
                            alt="Profile" 
                        />
                    </div>

                    <Menu
                        anchorEl={anchorEl}
                        id="account-menu"
                        open={openMyAcc}
                        onClose={handleCloseMyAcc}
                        onClick={handleCloseMyAcc}
                        slotProps={{
                            paper: {
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.12))',
                                    mt: 1.5,
                                    minWidth: '220px',
                                    '&::before': {
                                        content: '""',
                                        display: 'block',
                                        position: 'absolute',
                                        top: 0,
                                        right: 14,
                                        width: 10,
                                        height: 10,
                                        bgcolor: 'background.paper',
                                        transform: 'translateY(-50%) rotate(45deg)',
                                        zIndex: 0,
                                    },
                                },
                            },
                        }}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                        <div className='px-4 py-3 flex items-center gap-3 outline-none'>
                            <div className='rounded-full w-10 h-10 overflow-hidden shrink-0'>
                                <img src={profileImg} className='w-full h-full object-cover' alt="" />
                            </div>
                            <div className='info'>
                                <h3 className='text-[14px] font-semibold leading-tight'>Angelina Gotelli</h3>
                                <p className='text-[11px] font-normal opacity-60'>admin-01@ecme.com</p>
                            </div>
                        </div>

                        <Divider />
                        
                        <MenuItem onClick={handleCloseMyAcc} className='flex items-center gap-3 py-2!'>
                            <UserIcon /> 
                            <span className='text-[14px] font-medium'>Profile</span>
                        </MenuItem>
                      
                        <MenuItem onClick={handleCloseMyAcc} className='flex items-center gap-3 py-2!'>
                            <LogoutIcon /> 
                            <span className='text-[14px] font-medium'>Sign Out</span>
                        </MenuItem>
                    </Menu>
                </div>
                    : 
                    <Button className='btn-blue btn-sm rounded-full!'>Sign In</Button>
                }

                
            </div>
        </header>
    );
};

export default Header;