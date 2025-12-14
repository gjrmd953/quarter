import React from 'react'
import Container from './Container'
import { CiLocationOn, CiTwitter } from 'react-icons/ci'
import { MdOutlineEmail } from 'react-icons/md'
import { SlSocialFacebook } from 'react-icons/sl'
import { RiVimeoLine } from 'react-icons/ri'

const Header = () => {
    return (
        <div className=' bg-[#0A2C3D]'>
            <Container>
                <div className='flex items-center'>
                    <div className="w-1/2">
                        <div className="flex gap-5 items-center font-NITO text-white cursor-pointer">
                            <div className="flex gap-1 items-center">
                                <CiLocationOn />
                                <h3>254 Lillian Blvd, Holbrook</h3>
                            </div>
                            <div className="flex gap-1 items-center">
                                <MdOutlineEmail />
                                info@santizex-site.com
                            </div>
                        </div>

                    </div>
                    <div className="w-1/2">
                        <div className="flex justify-end items-center text-white gap-3 cursor-pointer">
                            <div className="flex gap-3 ">
                                <SlSocialFacebook />
                                <CiTwitter />
                                <RiVimeoLine />
                            </div>
                            <div className="bg-[#FF5A3C] py-3 px-7">
                                <h2 className='font-POPIN '>Add Listings</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Header