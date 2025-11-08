import { Badge } from "@/components/ui/badge";
import {
  Twitter,
  Facebook,
  Instagram,
  Github,
  CreditCard,
  WalletCardsIcon,
  Copyright,
} from "lucide-react";
export default function Footer() {
  return (
    <>
      <footer className="flex flex-col justify-center items-center gap-2 w-full bg-gray-300 ">
        <div className="py-8 px-8 flex justify-center items-start flex-wrap w-full">
          <div className="flex-1 flex flex-col justify-center items-start px-4">
            <h1 className="text-3xl font-extrabold text-primary font-raley leading-tight">
              SHOP.CO
            </h1>
            <p className="text-xs text-muted-foreground font-raley text-left">
              We have clothes that suit your style and which you're proud to
              wear from women to men
            </p>
            <div className="w-full flex justify-start items-center gap-2 flex-warp pr-2 mt-4">
              <Badge variant="secondary" className="p-2 rounded-full">
                <Twitter />
              </Badge>
              <Badge variant="secondary" className="p-2 rounded-full">
                <Facebook />
              </Badge>
              <Badge variant="secondary" className="p-2 rounded-full">
                <Instagram />
              </Badge>
              <Badge variant="secondary" className="p-2 rounded-full">
                <Github />
              </Badge>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="flex flex-col justify-start items-start gap-2">
              <h1 className="text-primary font-semibold font-raley">COMPANY</h1>
              <p className="text-primary text-sm font-light font-raley">
                About
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Features
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Works
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Career
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center px-4">
            <div className="flex flex-col justify-start items-start gap-2">
              <h1 className="text-primary font-semibold font-raley">HELP</h1>
              <p className="text-primary text-sm font-light font-raley">
                Customer Support
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Delievery Details
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Terms & Conditions
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Privacy Policy
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center px-4">
            <div className="flex flex-col justify-start items-start gap-2">
              <h1 className="text-primary font-semibold font-raley">FAQ</h1>
              <p className="text-primary text-sm font-light font-raley">
                Account
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Manage Delieveries
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Orders
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Payments
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center px-4">
            <div className="flex flex-col justify-start items-start gap-2">
              <h1 className="text-primary font-semibold font-raley">
                Resources
              </h1>
              <p className="text-primary text-sm font-light font-raley">
                Free eBooks
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Development tutorial
              </p>
              <p className="text-primary text-sm font-light font-raley">
                How to - Blog
              </p>
              <p className="text-primary text-sm font-light font-raley">
                Youtube Playlist
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-muted-foreground py-4 px-2 w-[96%] flex justify-between items-center flex-wrap">
          <p className="text-xs text-muted-foreground font-raley text-left">
            Shop.co <Copyright className="inline-block" size={16} /> 2025. All
            Rights Reserved
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            <CreditCard className="inline-block" size={16} />
            <WalletCardsIcon className="inline-block" size={16} />
          </div>
        </div>
      </footer>
    </>
  );
}
