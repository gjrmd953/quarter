import React from 'react'
import Logo from "../assets/logo.png"
import Container from './Container'
import { IoIosSearch } from 'react-icons/io'
import { CiHeart } from 'react-icons/ci'
import { FaRegUser } from 'react-icons/fa'

const Navbar = () => {
    return (
        <div className='py-5'>
            <Container>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-x-3 cursor-pointer">
                        <img src={Logo} alt="" />
                        {/* <h2 className='font-POPIN font-bold text-3xl text-[#0A2C3D]'>Quarter</h2> */}
                    </div>

                    <ul className='flex  items-center gap-x-20 font-NITO cursor-pointer'>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Home</li>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Properties</li>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Property</li>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Blog</li>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Pages</li>
                        <li className='font-bold text-[#0A2C3D] text-[18px] hover:text-[#FF5A3C]'>Contact</li>
                    </ul>

                    <div className="flex gap-5 items-center cursor-pointer">
                        <div className="h-9 w-10  flex items-center justify-center shadow-md">
                            <FaRegUser />
                        </div>
                         <div className="h-9 w-10 flex items-center justify-center shadow-md">
                            <CiHeart />
                         </div>
                        <div className="h-9 w-10 flex items-center justify-center shadow-md">
                            <IoIosSearch />
                        </div>
                       
                    </div>
                </div>

            </Container>
        </div>
    )
}

export default Navbar