import Image from "next/image";

export default function seccomp() {
  return (
    <div>
      <div className="flex flex-col bg-white items-center">
        <div className="flex flex-col items-center text-center justify-center min-h-[40vh]">
          {/* upper headline center text */}
          <p className="primary-text font-semibold text-[16px]">
            SECURITY & COMPLIANCE
          </p>
          <p className="text-[48px] font-medium text-black">
            Enterpise-Grade Protection for Your Business
          </p>
          <p className="text-gray-600 text-[18px] max-w-xl">
            Our platform is designed to meet the highest industry standards,
            ensuring your transactions, customer data, and financial operations
            remain secure and fully compliant with global regulations.{" "}
          </p>
        </div>

        <div className="w-full mx-auto gap-6 flex justify-center flex-row">
          {/* text container */}
          <div className=" py-7">
            <div className="w-129.75">
              <div className="py-4 pl-5 gap-8">
                <div>
                  {" "}
                  <p className="text-[18px] font-medium">
                    {" "}
                    End-to-End Encryption
                  </p>
                </div>
                <p className="text-[18x] text-rgb[(96,96,96)] opacity-60 ">
                  Every transaction is encrypted, safeguarding sensitive
                  financial data from unauthorized access.{" "}
                </p>
              </div>

              <div className="py-4 pl-5 gap-8">
                <div>
                  {" "}
                  <p className="text-[18px] font-medium">
                    PCI DSS Level 1 Compliance
                  </p>
                </div>
                <p className="text-[18x] text-rgb[(96,96,96)] opacity-60 ">
                  Ensuring the highest level of payment security for processing
                  transactions.
                </p>
              </div>

              <div className="py-4 pl-5 gap-8">
                <div>
                  {" "}
                  <p className="text-[18px] font-medium">
                    AI-Powered Fraud Detection
                  </p>
                </div>
                <p className="text-[18x] text-rgb[(96,96,96)] opacity-60 ">
                  Advanced machine learning models analyze transaction patterns
                  to detect and prevent fraudulent activities in real-time.
                </p>
              </div>

              <div className="py-4 pl-5 gap-8">
                <div>
                  {" "}
                  <p className="text-[18px] font-medium">
                    Regulatory Compliance (KYC, AML, PSD2)
                  </p>
                </div>
                <p className="text-[18x] text-rgb[(96,96,96)] opacity-60 ">
                  Built-in compliance solutions to meet global financial
                  regulations and ensure a seamless user verification process.
                </p>
              </div>
            </div>
          </div>

          {/* image container */}
          <div className="py-7 ">
            <Image
              src="/seccomp.svg"
              alt="Global Payments"
              width={350}
              height={350}
              className="w-auto h-auto"
            />
          </div>
        </div>

        <div className="flex flex-row mx-auto w-full justify-around">
          <div>
            {" "}
            <Image
              src="/logoipsum.svg"
              alt="Global Payments"
              width={220}
              height={40}
              className="w-auto h-auto"
            />{" "}
          </div>
          <div>
            {" "}
            <Image
              src="/logoipsum.svg"
              alt="Global Payments"
              width={220}
              height={40}
              className="w-auto h-auto"
            />{" "}
          </div>
          <div>
            {" "}
            <Image
              src="/logoipsum.svg"
              alt="Global Payments"
              width={220}
              height={40}
              className="w-auto h-auto"
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <Image
              src="/logoipsum.svg"
              alt="Global Payments"
              width={220}
              height={40}
              className="w-auto h-auto"
            />{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
