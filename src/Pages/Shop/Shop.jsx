import React from 'react'
import Header from '../../Shared/Components/Header'
import Card from '../../Shared/Components/Card'
import Footer from '../../Shared/Components/Footer'
import  Produk1 from '../../Shared/Assets/Produk1.png'
import { Link } from "react-router-dom";
function Shop() {
  return (
    <div className='font-poppins'>
         <Header></Header>
         <div className='h-[1200px] bg-[#F9F8FB]'>
                 <div className='flex justify-center gap-[70px] pt-[50px] items-center '>
                        <span>Face Care</span>
                        <span>Body Care</span>
                        <span>Hand & Foot Care</span>
                        <span>Lip Care</span>
                        <span>Hair Care</span>
                        <span>Special Treatment</span>
                 </div>

                 <div className='flex justify-center gap-[50px] mt-[50px]'>
                    <Link to="/Product"  className='no-underline text-[black]'>
                    <Card image={Produk1} title="Lumiere Pure" subtitle="Gentle Face Cleanser" ></Card>
                    </Link>
                        
                        <Card title=""></Card>
                        <Card title=""></Card>
                        <Card title=""></Card>
                 </div>
                 <div className='flex justify-center gap-[50px] mt-[50px]'>
                        <Card title></Card>
                        <Card title=""></Card>
                        <Card title=""></Card>
                        <Card title=""></Card>
                 </div>


         </div>

    <Footer></Footer>
    </div>
  )
}


export default Shop
