import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  return (
    <div className="py-5 px-20 fixed top-0 left-0 w-full flex flex-row items-center justify-between">
      <div>
        <Image src="/Logo.svg" alt="logo" width={100} height={80} priority />{" "}
      </div>
      <div className="flex gap-10">
        <Link href="/" className="text-[16px] font-medium">
          Home
        </Link>
        <Link href="/solutions" className="text-[16px] font-medium">
          Solutions
        </Link>
        <Link href="/integration" className="text-[16px] font-medium">
          Integration
        </Link>
        <Link href="/pricing" className="text-[16px] font-medium">
          Pricing
        </Link>
        <Link href="/resources" className="text-[16px] font-medium">
          Resources
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <Link href={"/login"} className="text-[16px] font-medium">
          Login
        </Link>
        <button className="primary font-medium text-[14px] px-3.5 py-2.5 rounded-lg ">
          Get Started
        </button>
      </div>
    </div>
  );
}
