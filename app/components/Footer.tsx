import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <div className="w-full bg-white px-25 py-14">
      <div className="gap-30 flex flex-col justify-between">
        <div className="flex flex-row justify-between">
          <div>
            <Image
              src="/Logob.svg"
              alt="logo"
              width={100}
              height={80}
              priority
            />

            <p>support@ginech.com</p>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-black font-semibold text-[18px]"> Company</p>

            <div className="flex flex-col gap-4">
              <Link
                href="/about-us"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                About Us
              </Link>
              <Link
                href="/careers"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Careers
              </Link>
              <Link
                href="/press"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Press
              </Link>
              <Link
                href="/blog"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Blog
              </Link>
            </div>
          </div>{" "}
          <div className="flex flex-col gap-6">
            <p className="text-black font-semibold text-[18px]"> Products</p>

            <div className="flex flex-col gap-4">
              <Link
                href="/payments"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Payments
              </Link>
              <Link
                href="/docs"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                API & Developer Docs
              </Link>
              <Link
                href="/pricing"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Pricing
              </Link>
              <Link
                href="/security"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Security
              </Link>
            </div>
          </div>{" "}
          <div className="flex flex-col gap-6">
            <p className="text-black font-semibold text-[18px]"> Resources </p>

            <div className="flex flex-col gap-4">
              <Link
                href="/help"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Help Center
              </Link>
              <Link
                href="/faqs"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                FAQs
              </Link>
              <Link
                href="/case-studies"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Case Studies
              </Link>
              <Link
                href="/webinars"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Webinars
              </Link>
              <Link
                href="/webinars"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Webinars
              </Link>
            </div>
          </div>{" "}
          <div className="flex flex-col gap-6">
            <p className="text-black font-semibold text-[18px]"> Legal</p>

            <div className="flex flex-col gap-4">
              <Link
                href="/privacy-policy"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Terms of Service
              </Link>
              <Link
                href="/compliance"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Compliance
              </Link>
              <Link
                href="/security-trust"
                className="text-[16px] text-[rgb(135,135,135)] opacity-50"
              >
                Security & Trust
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between">
          <p> @ 2025 finech. All Rights Reserved.</p>
          <div className=" flex flex-row gap-[24px]">
            <p>Login</p>
            <p>Signup</p>
          </div>
        </div>
      </div>
    </div>
  );
}
