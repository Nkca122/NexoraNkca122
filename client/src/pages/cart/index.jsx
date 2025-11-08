import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Trash } from "lucide-react";

export default function Cart() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/cart`
        );
        setCart(data?.cart);
      } catch (err) {
        console.error("Failed to fetch cart:", err);
      }
    })();
  }, []);

  const handleDelete = async (itemId) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/cart/${itemId}`);
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item._id !== itemId),
      }));
    } catch (err) {
      console.error("Failed to delete item:", err);
    }
  };

  return (
    <section className="flex flex-col justify-start items-center min-h-screen overflow-y-auto py-8">
      <div className="flex justify-between items-center w-full py-8 border-b-2">
        <h1 className="font-bold text-4xl">Cart</h1>
        <Link to="/checkout" asChild>
          <Button className="px-4 rounded-full font-semibold text-xs">
            Proceed to checkout
          </Button>
        </Link>
      </div>
      {cart?.items?.length > 0 ? (
        <div className="flex flex-col justify-start items-end gap-2 w-full mt-4">
            <h1 className="text-2xl font-bold text-muted-foreground">
                Items
            </h1>
          {cart.items.map((it) => (
            <Card key={it._id} className="w-full py-0 pr-4">
              <div className="flex justify-between items-center w-full p-0">
                <div className="w-[150px] h-[150px] overflow-hidden rounded-2xl">
                  <img src={it?.product.image} alt={it?.product.name} />
                </div>

                <div className="inline-flex flex-col justify-center items-end">
                  <h1 className="font-bold font-raley">{it?.product.name}</h1>
                  <div className="flex flex-col justify-center items-start">
                    <p className="text-xs">
                      Price per unit: $ {it?.product.price}
                    </p>
                    <p className="text-xs">Qty: {it?.qty} pc(s)</p>
                    <p className="text-xs font-semibold">
                      Subtotal: $ {it?.subtotal}
                    </p>
                  </div>
                  <div className="mt-2">
                    <Button
                      variant="secondary"
                      className="text-red-500 border border-red-500"
                      onClick={() => handleDelete(it._id)}
                    >
                      <Trash />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground mt-8">
          Your cart is empty. Please continue shopping
        </p>
      )}
    </section>
  );
}
