import { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "react-router-dom";

export default function Checkout() {
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    const getReceipt = async () => {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/checkout`,
          {}
        );
        return res.data?.receipt;
      } catch (err) {
        console.error("Checkout error:", err);
        return null;
      }
    };

    getReceipt()
      .then((res) => setReceipt(res))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="p-8 flex flex-col justify-start items-start min-h-screen">
      {receipt?.items?.length > 0 ? (
        <>
          <h1 className="text-2xl font-bold mb-4">Order Summary</h1>
          <Table className="w-full border">
            <TableCaption>
              <Link to="/cart" className="underline">Review your purchased items</Link>
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px] text-left">#</TableHead>
                <TableHead className="text-left">Product</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-center">Price</TableHead>
                <TableHead className="text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receipt.items.map((item, index) => (
                <TableRow key={item.product._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.product.name}</TableCell>
                  <TableCell className="text-center">{item.qty}</TableCell>
                  <TableCell className="text-center">
                    $ {item.product.price}
                  </TableCell>
                  <TableCell className="text-right">
                    $ {item.subtotal}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={4} className="font-semibold text-right">
                  Total
                </TableCell>
                <TableCell className="font-bold text-right">
                  ${" "}
                  {receipt.total ||
                    receipt.items.reduce((a, b) => a + b.subtotal, 0)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </>
      ) : (
        <p className="text-muted-foreground mt-8">
          Cannot checkout with an empty cart.
        </p>
      )}
    </section>
  );
}
