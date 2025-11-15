import React from "react";
import Header from "../../Shared/Components/Header";
import Footer from "../../Shared/Components/Footer";
import CardBig from "../../Shared/Components/CardBig";
import CardSmall from "../../Shared/Components/CardSmall";
import Produk1 from "../../Shared/Assets/Produk1.png";
import { FaStar } from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";
import { FaTruck } from "react-icons/fa";
import { FaMoneyBill } from "react-icons/fa";
import { IoPersonCircleSharp } from "react-icons/io5";
import { IoMdMore } from "react-icons/io";
import ReviewCard from "../../Shared/Components/ReviewCard";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import Card from "../../Shared/Components/Card";
import { useState } from "react";

function Product() {
  const [position, setPosition] = useState(0);

  const scrollLeft = () => {
    setPosition((prev) => prev + 300);
  };

  const scrollRight = () => {
    setPosition((prev) => prev - 300);
  };

  return (
    <div className="font-poppins bg-[#F9F8FB]  ">
      <Header></Header>
      <div className="pt-[60px] h-[1000px] ] flex justify-center gap-[150px]">
        <div>
          <CardBig image={Produk1}></CardBig>
          <div className="flex gap-[20px] mt-[20px]">
            <CardSmall></CardSmall>
            <CardSmall></CardSmall>
            <CardSmall></CardSmall>
            <CardSmall></CardSmall>
          </div>
        </div>

        <div className="h-[670px] w-[581px] bg-[#F9F8FB] flex flex-col justify-between">
          <div className="h-[149px] flex justify-between">
            <div className="flex flex-col justify-between">
              <div
                style={{ fontWeight: 600 }}
                className="text-[white] h-[24px] w-[114px] rounded-full bg-[black] items-center flex justify-center text-[13px]"
              >
                BEST SELLER
              </div>
              <div className="">
                <h1>Lumiere Pure</h1>
                <span style={{ fontWeight: 400 }}>Gentle Face Cleaner</span>
              </div>
              <div className="flex">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>

            <div className="flex flex-col gap-[15px] justify-between items-end">
              <span style={{ fontWeight: 400 }} className="text-[14px]">
                30 ML / 1.1 OZr
              </span>
              <h1>$12</h1>
              <MdArrowDropDown></MdArrowDropDown>
            </div>
          </div>

          <div className="flex gap-[10px]">
            <div className="h-[51px] w-[284px] bg-[black] text-[white] flex items-center justify-center hover:bg-[white] hover:text-[black] duration-300 ">
              ADD TO CART
            </div>
            <div className="h-[51px] w-[284px] border-solid border-[black] text-[black] flex items-center justify-center hover:bg-[black] hover:text-[white] duration-300 ">
              BUY IT NOW
            </div>
          </div>

          <div className="h-[52px] w-[190px] flex flex-col">
            <div className="flex items-center gap-[5px]">
              <FaTruck />
              <span className="text-[13px]">Instant Delivery (3 Days)</span>
            </div>

            <div className="flex items-center gap-[5px]">
              <FaMoneyBill />
              <span className="text-[13px]">Money-back Guarantee</span>
            </div>
          </div>

          <div className="h-[300px] flex flex-col gap-[20px]">
            <span style={{ fontWeight: 600 }}>Description</span>
            <div className="text-[14px] flex flex-col gap-[20px]">
              <p>
                Like the first touch of morning sunlight, Lumière Pure awakens
                the skin with effortless clarity. This gentle cleanser melts
                away impurities, excess oil, and daily fatigue — leaving behind
                only freshness, softness, and quiet radiance.{" "}
              </p>
              <p>
                Infused with White Tea Extract, Chamomile, and Botanical Amino
                Acids, the formula respects your skin’s natural balance while
                deeply purifying pores. Its delicate, airy texture transforms
                into a creamy lather that caresses rather than strips, making it
                ideal for all skin types, even the most sensitive.{" "}
              </p>
              <p>
                Each wash is more than cleansing — it’s a moment of renewal,
                where the skin finds its calm, and the spirit finds its light.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="  h-[198px]  flex flex-col  items-center gap-[30px]  bg-[#F9F8FB]">
        <div className="w-[1400px] flex flex-col">
          <div className=" flex justify-between ">
            <h3>Comments</h3>
            <span className="text-[13px]">See All Comments</span>
          </div>
          <div className="flex gap-[25px] w-[500px]">
            <ReviewCard
              name="Rasta"
              rating="5"
              time="1 Day Ago"
              text="Leaves my skin fresh and super smooth. It’s perfect for daily use!"
            ></ReviewCard>
            <ReviewCard></ReviewCard>
            <ReviewCard></ReviewCard>
            <ReviewCard></ReviewCard>
          </div>
        </div>
      </div>
      <div className="h-[656px]  mt-[100px] flex flex-col gap-[20px] items-center">
        <div className="flex flex-col w-[1400px] ">
          <div className="flex items-center justify-between">
            <h3>Similar Items</h3>
            <div>
              <IoIosArrowDropleftCircle
                onClick={scrollLeft}
                className="w-[28px] h-[28px] cursor-pointer active:text-[white]"
              />
              <IoIosArrowDroprightCircle
                onClick={scrollRight}
                className="w-[28px] h-[28px] active:text-[white] cursor-pointer transition-100"
              />
            </div>
          </div>
          <div className="overflow">
            <div
              className="flex gap-[50px] transition-transform duration-300"
              style={{ transform: `translateX(${position}px)` }}
            >
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
              <Card />
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Product;
