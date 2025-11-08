import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Index() {
  const [products, setProducts] = useState([]);

  // Loading States
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/products`
        );
        return res.data?.products;
      } catch (err) {
        console.error("Failed to fetch products:", err);
        return [];
      }
    };

    getProducts()
      .then((res) => setProducts(res))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      {/* Hero Section */}
      {success && (
        <Dialog
          open={success}
          onOpenChange={(open) => !open && setSuccess(false)}
        >
          <DialogContent className="flex flex-col justify-center items-start gap-4 px-4 py-8 shadow-xs outline">
            <DialogHeader className="px-4">
              <DialogTitle className="text-green-600 font-bold text-4xl font-raley">
                Item Succesfully Added To Cart
              </DialogTitle>
              <DialogDescription>
                <p className="text-muted-foreground text-xs text-left">
                  This product has been succesfully added to the cart. You can
                  check it out in cart or keep on shopping
                </p>
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Link to="/cart">
                <Button variant="link" className="font-bold group">
                  Check out cart
                  <Badge
                    variant="secondary"
                    className="group-hover:outline p-2 rounded-full"
                  >
                    <ShoppingCart />
                  </Badge>
                </Button>
              </Link>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {err && (
        <Dialog open={err} onOpenChange={(open) => !open && setErr(false)}>
          <DialogContent className="flex flex-col justify-center items-start gap-4 px-4 py-8 shadow-xs outline">
            <DialogHeader>
              <DialogTitle className="text-red-600 font-bold text-4xl font-raley">
                Something went wrong !!
              </DialogTitle>
              <DialogDescription>
                <p className="text-muted-foreground text-xs text-left">
                  There was a problem adding the product to your cart. Please
                  try again
                </p>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}

      <section className="h-screen">
        <div className="flex flex-col-reverse lg:flex-row justify-center items-center h-full gap-2">
          <div className="flex-1 flex flex-col justify-center items-start gap-2 h-full py-8">
            <h1 className="font-raley text-left text-6xl font-extrabold">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>
            <p className="text-muted-foreground text-xs">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your indiviuality and cater to your sense of
              style
            </p>
            <Button className="rounded-full px-8 font-semibold">
              Shop Now
            </Button>
            <div className="flex flex-wrap justify-center items-center gap-0 w-full">
              <div className="flex-1 flex flex-col justify-center items-start gap-0 border-r-2 px-2 border-primary">
                <h1 className="font-semibold text-4xl">200+</h1>
                <p className="text-muted-foreground text-sm leading-none">
                  International Brands
                </p>
              </div>
              <div className="flex-1 flex flex-col justify-center items-start gap-0 border-r-2 px-2 border-primary">
                <h1 className="font-semibold text-4xl">2,000+</h1>
                <p className="text-muted-foreground text-sm leading-none">
                  High Quality Products
                </p>
              </div>
              <div className="flex-1 flex flex-col justify-center items-start gap-0 px-2">
                <h1 className="font-semibold text-4xl">30,000+</h1>
                <p className="text-muted-foreground text-sm leading-none">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>
          <div
            className="flex-1 flex justify-center items-center bg-center bg-contain bg-no-repeat h-full"
            style={{
              backgroundImage: "url(/assets/hero.png)",
            }}
          />
        </div>
      </section>
      <div className="bg-primary py-8 px-8 w-screen -translate-x-8 lg:-translate-x-32 flex flex-wrap justify-around items-center gap-4">
        <img src="/assets/calvin.png" alt="" />
        <img src="/assets/gucci.png" alt="" />
        <img src="/assets/prada.png" alt="" />
        <img src="/assets/versace.png" alt="" />
        <img src="/assets/zara.png" alt="" />
      </div>
      {/* Products section */}
      <section className="py-8 flex flex-col justify-center items-center gap-2">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(325px,1fr))] w-full gap-4">
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            products.map((p) => {
              return (
                <Card
                  id={p._id}
                  className="col-span-1 row-span-1 flex flex-col justify-center items-center gap-2 shadow-xs"
                >
                  <CardContent>
                    <div className="w-[300px] h-[300px] overflow-hidden flex justify-center items-center rounded-2xl border">
                      <img src={`${p.image}`} alt="" />
                    </div>
                  </CardContent>
                  <CardHeader className="w-[300px]">
                    <div className="flex flex-col justify-center items-start gap-2">
                      <h1 className="text-muted-foreground font-bold text-left underline underline-offset-2">
                        {p.name}
                      </h1>
                      <p className="text-primary leading-none text-xs">
                        {p.description}
                      </p>
                      <p className="font-semibold text-xl font-raley">
                        $ {p.price}
                      </p>
                    </div>
                  </CardHeader>
                  <CardFooter className="w-[300px]">
                    <div className="flex justify-start items-center w-full">
                      <Button
                        disabled={loading}
                        className="rounded-full px-4 font-bold"
                        onClick={async () => {
                          setLoading(true);

                          await axios
                            .post(`${import.meta.env.VITE_BACKEND_URL}/cart`, {
                              productId: p._id,
                              qty: 1,
                            })
                            .then((res) => {
                              setSuccess(true);
                            })
                            .catch((err) => {
                              setErr(true);
                            })
                            .finally(() => {
                              setLoading(false);
                            });
                        }}
                      >
                        Add to Cart +
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
