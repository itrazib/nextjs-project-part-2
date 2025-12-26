import { Geist, Geist_Mono, Roboto } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import CartProvider from "@/context/CartProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: ['400','500','700'],
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata = {
  title: {
    default: "Yantun Khaijan",
    template: "%s | Yantun Khaijan"
  },
  description: "Best fastfood in tangail",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className}  antialiased`}
      >
        <header className=" bg-sky-200 shadow rounded px-4">
          <div className="flex justify-between items-center">
            <Link href={"/"}>
              <div className="flex gap-2 items-center">
                <img src="/logo.jpg" alt="" className="w-10 h-10 rounded-2xl" />
                <p className="font-bold text-2xl">FoodPanda</p>
              </div>
            </Link>
            <div >
              <Link className="btn mr-5" href={"/foods"}>
                {" "}
                Foods
              </Link>
              <Link className="btn mr-5" href={"/reviews"}>
                {" "}
                Reviews
              </Link>
              <Link className="btn" href={"/feedback"}>Feedbacks</Link>
            </div>
          </div>
        </header>
      <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
