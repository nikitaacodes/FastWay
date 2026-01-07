import Image from "next/image";

export default function Whysec() {
  return (
    <div className="flex flex-col bg-white items-center">
      <div className="flex flex-col items-center text-center justify-center min-h-[40vh]">
        <p className="primary-text font-semibold text-[16px]">
          WHY CHOOSE FINECH?
        </p>
        <p className="text-[48px] font-medium text-black">
          Powering the Future of Finance
        </p>
        <p className="text-gray-600  text-[18px] max-w-xl">
          Unlock seamless transactions, secure financial services, and limitless
          scalability with our powerful API-driven infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-2 px-10 justify-items-center">
        <div className="border border-gray-300 p-6 rounded-3xl w-fit h-fit max-w-[30vw] max-h-[50vw]">
          <p className="text-[24px] font-medium text-black">Global Payments</p>
          <p className="py-1 text-[18px] text-gray-600 font-thin">
            Accept payments in 100+ currencies with instant settlement, ensuring
            smooth transactions across borders.
          </p>
          <div className="p-3 bg-transparent rounded-xl inline-block">
            <Image
              src="/globalpaym.svg"
              alt="Global Payments"
              width={350}
              height={350}
              className="w-auto h-auto"
            />
          </div>
        </div>

        <div className="border border-gray-300 p-6 rounded-3xl w-fit h-fit max-w-[50vw] max-h-[50vw]">
          <p className="text-[24px] font-medium text-black">
            {" "}
            Banking as a Service
          </p>
          <p className="py-1 text-[18px] text-gray-600 font-thin">
            Issue virtual and physical cards securely and manage funds
            effortlessly.
          </p>
          <div className="p-3 bg-transparent rounded-xl inline-block">
            <Image
              src="/bankserv.svg"
              alt="Banking as a Service"
              width={500}
              height={300}
              className="w-auto h-auto"
            />
          </div>
        </div>

        <div className="border border-gray-300 p-6 rounded-3xl w-fit h-fit max-w-[50vw] max-h-[50vw]">
          <p className="text-[24px] font-medium text-black">Scalability</p>
          <p className="py-1 text-[18px] text-gray-600 font-thin">
            API-driven system built to support startups and enterprises with
            flexibility and security.
          </p>
          <div className="p-3 bg-transparent rounded-xl inline-block">
            <Image
              src="/scalability.svg"
              alt="Scalability"
              width={350}
              height={350}
              className="w-auto h-auto"
            />
          </div>
        </div>

        <div className="border border-gray-300 p-6 rounded-3xl w-fit h-fit max-w-[30vw] max-h-[50vw]">
          <p className="text-[24px] font-medium text-black">
            {" "}
            Compliance & Security
          </p>
          <p className="py-1 text-[18px] text-gray-600 font-thin">
            Built-in KYC, AML, and fraud prevention to keep transactions
            compliant.
          </p>
          <div className="p-3 bg-transparent rounded-xl inline-block">
            <Image
              src="/sec.svg"
              alt="compliance&sec"
              width={350}
              height={350}
              className="w-auto h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
