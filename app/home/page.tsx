// src/app/home/page.tsx

import CompanyLogos from "@/components/landing/CompanyLogos";
import CustomCarousel from "@/components/landing/CustomCarousel";
import MarketPrices from "@/components/landing/MarketPrices";

const HomePage = () => {
  return (
    // <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="container mx-auto  mt-[72px]">
      {/* Promotional Slider */}
      <section className="my-8">
        <CustomCarousel />
      </section>

      {/* Companies Section */}
      <section className="my-8">
        <h2 className="text-2xl font-semibold mb-4">Companies</h2>
        <CompanyLogos />
      </section>

      {/* Market Price Information Section */}
      <section className="my-8">
        <h2 className="text-2xl font-semibold mb-4">Daily Market Prices</h2>
        <MarketPrices />
      </section>
    </div>
  );
};

export default HomePage;
