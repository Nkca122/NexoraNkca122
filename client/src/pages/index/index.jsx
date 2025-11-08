import { Button } from "@/components/ui/button";
export default function Index() {
  return (
    <>
      {/* Hero Section */}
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
      <section>

      </section>
    </>
  );
}
