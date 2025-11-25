import React from "react";
import Header from "../../Shared/Components/Header";
import Footer from "../../Shared/Components/Footer";
import Store from "../../Shared/Assets/Store.png";
import Logo from "../../Shared/Assets/LogoLagi.png";

function Ourstore() {
  return (
    <div className="font-poppins">
      <Header />

      <div
        className="h-[852px] bg-cover bg-center"
        style={{ backgroundImage: `url(${Store})` }}
      >
        <div className="w-[754px] h-[852px] pb-[50px] bg-[#F3F6FB] flex items-center justify-center">
          <div className="h-[682px] w-[511px] flex flex-col items-center">
            
            {/* Logo */}
            <div className="flex flex-col items-center gap-[5px]">
              <img src={Logo} alt="" className="w-[197px] h-[71px]" />
              <span className="font-[500] text-[16px] text-[#5B5B5B]">
                STORE LOCATION
              </span>
            </div>

            {/* Store List */}
            <div className="h-[525px] w-[511px] flex flex-col justify-between mt-[50px]">
              <hr />
              <div className="flex flex-col gap-[10px]">
                <h3 className="font-[600] text-[20px]">L'ORVIERE OFFICIAL STORE</h3>
                <p className="w-[482px] text-[#6D6D6D]">
                  Senayan City, [Flagship Store] Floor 01, Jl. Asia Afrika No.19, RW.3,
                  Gelora, Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10270
                </p>
              </div>
              <hr />
              <div className="flex flex-col gap-[10px]">
                <h3 className="font-[600] text-[20px]">L'ORVIERE STORE BEACHWALK</h3>
                <p className="w-[482px] text-[#6D6D6D]">
                  Beachwalk, 2nd Floor, Jl. Pantai Kuta Kuta, Kab. Badung Bali 80361
                </p>
              </div>
              <hr />
              <div className="flex flex-col gap-[10px]">
                <h3 className="font-[600] text-[20px]">L'ORVIERE STORE ALAM SUTERA</h3>
                <p className="w-[482px] text-[#6D6D6D]">
                  Living World Alam Sutra, UG Floor, Jl. Alam Sutra Boulevard No. Kav. 21,
                  Serpong Utara, Kota Tangerang Selatan, Banten 15325
                </p>
              </div>
              <hr />
            </div>

          </div>
        </div>
      </div>

      {/* Footer muncul sekarang */}
      <Footer />
    </div>
  );
}

export default Ourstore;
