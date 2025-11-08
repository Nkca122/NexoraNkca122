import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="flex justify-between items-center px-8 py-4 bg-primary">
        <div>
          <h1 className="text-secondary font-raley font-extrabold text-4xl">
            SHOP.CO
          </h1>
        </div>
        <div>
          <Link to={"/cart"}>
            <div className="flex justify-center items-center gap-2 border-0 group">
              <Badge variant="secondary" className="p-2 rounded-full group-hover:outline-2">
                <ShoppingCart />
              </Badge>
              <p className="font-raley text-secondary font-semibold text-xs underline-offset-1 group-hover:underline">
                Your Cart
              </p>
            </div>
          </Link>
        </div>
      </header>
    </>
  );
}
