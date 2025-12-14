import React from 'react'
import Container from './Container'
import Ban from "../assets/banner.png"

const  Banner = () => {
  return (
   <div className='bg-[url(/banner.png)] bg-cover w-full bg-center pt-23.5 pb-[172px]'>
      <Container>
          <div className="">
            <img src={Ban} alt="" />
          </div>
      </Container>
    </div>
  )
}

export default Banner