import Image from "next/image";

export default function Seccomp() {
  return (
    <div className="py-[80px] bg-white w-full overflow-x-hidden">
      <div className="flex flex-col items-center w-full">
        {/* Headline */}
        <div className="flex flex-col items-center text-center justify-center min-h-[40vh] gap-4 px-6 md:px-0 w-full max-w-[784px]">
          <p className="primary-text font-semibold text-[16px]">
            SECURITY & COMPLIANCE
          </p>
          <h1 className="text-[32px] md:text-[48px] font-medium text-black leading-tight">
            Enterprise-Grade Protection for Your Business
          </h1>
          <p className="text-gray-600 text-[16px] md:text-[18px] max-w-[90%] md:max-w-xl">
            Our platform meets top industry standards, keeping transactions,
            customer data, and financial operations secure and compliant.
          </p>
        </div>

        {/* Content Row */}
        <div className="w-full flex justify-center px-6 md:px-[80px] mt-10">
          <div className="w-full max-w-[1100px] flex flex-row justify-between gap-6">
            {/* Text Cards */}
            <div className="flex flex-col gap-6 w-full md:w-1/2">
              <div className="border border-gray-300 rounded-2xl p-5 flex flex-col gap-2 w-full">
                <p className="text-[18px] font-medium text-black">
                  End-to-End Encryption
                </p>
                <p className="text-gray-600 text-[16px] opacity-60">
                  Every transaction is encrypted, shielding financial data from
                  unauthorized access.
                </p>
              </div>

              <div className="border border-gray-300 rounded-2xl p-5 flex flex-col gap-2 w-full">
                <p className="text-[18px] font-medium text-black">
                  PCI DSS Level 1 Compliance
                </p>
                <p className="text-gray-600 text-[16px] opacity-60">
                  Highest-tier payment security for processing transactions
                  safely.
                </p>
              </div>

              <div className="border border-gray-300 rounded-2xl p-5 flex flex-col gap-2 w-full">
                <p className="text-[18px] font-medium text-black">
                  AI-Powered Fraud Detection
                </p>
                <p className="text-gray-600 text-[16px] opacity-60">
                  ML models analyze patterns to detect and block fraud in
                  real-time.
                </p>
              </div>

              <div className="border border-gray-300 rounded-2xl p-5 flex flex-col gap-2 w-full">
                <p className="text-[18px] font-medium text-black">
                  Regulatory Compliance
                </p>
                <p className="text-gray-600 text-[16px] opacity-60">
                  Built-in support for KYC, AML, PSD2 and global financial
                  regulations.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="hidden md:flex justify-center items-center w-1/2">
              <Image
                src="/seccomp.svg"
                alt="Security illustration"
                width={500}
                height={450}
                className="w-auto h-auto"
                priority
              />
            </div>
          </div>
        </div>

        {/* Bottom Logos */}
        <div className="flex flex-row flex-wrap justify-center items-center gap-6 mt-16 px-6">
          <Image
            src="/logoipsum.svg"
            alt="partner logo"
            width={200}
            height={40}
          />
          <Image
            src="/logoipsum.svg"
            alt="partner logo"
            width={200}
            height={40}
          />
          <Image
            src="/logoipsum.svg"
            alt="partner logo"
            width={200}
            height={40}
          />
          <Image
            src="/logoipsum.svg"
            alt="partner logo"
            width={200}
            height={40}
          />
        </div>
      </div>
    </div>
  );
}
