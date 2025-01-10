// ajker-bazar/app/components/MarketPrices.tsx

import React from "react";

const MarketPrices = () => {
  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          <th className="py-2 px-4 border-b">Product</th>
          <th className="py-2 px-4 border-b">Price</th>
        </tr>
      </thead>
      <tbody>
        {/* Example price entries */}
        <tr>
          <td className="py-2 px-4 border-b">Vegetable 1</td>
          <td className="py-2 px-4 border-b">৳50</td>
        </tr>
        <tr>
          <td className="py-2 px-4 border-b">Vegetable 2</td>
          <td className="py-2 px-4 border-b">৳40</td>
        </tr>
        {/* Add more products as needed */}
      </tbody>
    </table>
  );
};

export default MarketPrices;
