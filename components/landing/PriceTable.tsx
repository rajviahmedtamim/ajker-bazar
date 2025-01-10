import {
  Table,
  TableHeader,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

const PriceTable = () => {
  const products = [
    { name: "Potatoes", price: "BDT 30/kg" },
    { name: "Onions", price: "BDT 45/kg" },
    // Add more products
  ];
  return (
    <Table className="w-full text-left mt-8">
      <TableHeader>
        <TableRow>
          <TableCell>Product</TableCell>
          <TableCell>Price</TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product, index) => (
          <TableRow key={index}>
            <TableCell>{product.name}</TableCell>
            <TableCell>{product.price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default PriceTable;
