import React from "react";
import Header from "../../Shared/Components/Header";
import { RiArrowDropDownLine } from "react-icons/ri";
import SkinSection from "./Components/SkinSection";
import Footer from "../../Shared/Components/Footer";

function Glow() {
  return (
    <div className=" bg-[#F3F6FB] font-poppins">
      <Header></Header>

      <div className="flex flex-col items-center">
        <div className="flex justify-center gap-[70px] pt-[50px] items-center ">
          <span className="font-[500]">Face Care</span>
          <span className="text-[#707070]">Body Care</span>
          <span className="text-[#707070]">Hand & Foot Care</span>
          <span className="text-[#707070]" >Lip Care</span>
          <span className="text-[#707070]">Hair Care</span>
          <span className="text-[#707070]">Special Treatment</span>
        </div>

        <div className="w-[1104px]  mt-[40px] ">
          <SkinSection
            title="Acne Prone Skin"
            description="Acne appears when pores..."
            howToFix="Acne happens when pores..."
            whatYouNeed={[
              "Salicylic Acid (BHA) – unclogs pores",
              "Benzoyl Peroxide – kills acne bacteria",
              "Niacinamide – reduces redness & oil",
              "Clay Mask – absorbs excess oil",
              "Non-comedogenic moisturizer",
            ]}
          ></SkinSection>
          <SkinSection
            title="Dull Skin"
            description="Acne appears when pores..."
            howToFix="Acne happens when pores..."
            whatYouNeed={[
              "Salicylic Acid (BHA) – unclogs pores",
              "Benzoyl Peroxide – kills acne bacteria",
              "Niacinamide – reduces redness & oil",
              "Clay Mask – absorbs excess oil",
              "Non-comedogenic moisturizer",
            ]}
          ></SkinSection>
          <SkinSection
            title="Dry Skin"
            description="Acne appears when pores..."
            howToFix="Acne happens when pores..."
            whatYouNeed={[
              "Salicylic Acid (BHA) – unclogs pores",
              "Benzoyl Peroxide – kills acne bacteria",
              "Niacinamide – reduces redness & oil",
              "Clay Mask – absorbs excess oil",
              "Non-comedogenic moisturizer",
            ]}
          ></SkinSection>
          <SkinSection
            title="Oily Skin"
            description="Acne appears when pores..."
            howToFix="Acne happens when pores..."
            whatYouNeed={[
              "Salicylic Acid (BHA) – unclogs pores",
              "Benzoyl Peroxide – kills acne bacteria",
              "Niacinamide – reduces redness & oil",
              "Clay Mask – absorbs excess oil",
              "Non-comedogenic moisturizer",
            ]}
          ></SkinSection>
          <SkinSection title="Sensitive Skin"></SkinSection>
          <SkinSection title="Dark Spots"></SkinSection>
          <SkinSection title="Sensitive Skin"></SkinSection>
          <SkinSection title="Enlarged Pores"></SkinSection>
          <SkinSection title="Uneven Skin Textures"></SkinSection>
          <SkinSection title="Fine Lines & Aging"></SkinSection>
          <SkinSection title="Combination Skin"></SkinSection>
        </div>
      </div>
      
      <Footer></Footer>
    </div>
    
  );
}

export default Glow;
