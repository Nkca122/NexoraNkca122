import Header from "@/components/header";
import Footer from "@/components/footer";
import { Outlet } from "react-router-dom";
export default function Layout() {
  return (
    <>
      <Header />
      <main className="min-h-screen w-screen bg-secondary px-8 lg:px-32 overflow-x-hidden">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
