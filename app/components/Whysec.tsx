import Image from "next/image";

export default function Whysec() {
  return (
    <div className="flex flex-col py-[50px] px-[80px] gap-[80px] bg-white items-center">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center justify-center w-full min-h-[40vh]">
        <p className="primary-text font-semibold text-[16px]">
          WHY CHOOSE FINECH?
        </p>
        <div className="flex flex-col gap-[12px]">
          <p className="text-[32px] md:text-[48px] font-medium text-black leading-tight">
            Powering the Future of Finance
          </p>
          <p className="text-gray-600 text-[16px] md:text-[18px] max-w-[90%] md:max-w-[628px]">
            Unlock seamless transactions, secure financial services, and
            limitless scalability with our powerful API-driven infrastructure.
          </p>
        </div>
      </div>

      {/* Cards Container — responsive fix here */}
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-[24px] w-full max-w-[1100px]">
        {/* Card 1 */}
        <div className="border border-gray-300 p-[24px] w-full md:w-[519px] rounded-3xl">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <Image src="/globevec.svg" alt="globe" width={22} height={22} />
              <p className="text-[24px] font-medium text-black">
                Global Payments
              </p>
            </div>
            <p className="text-[16px] md:text-[18px] text-gray-600 font-normal">
              Accept payments in 100+ currencies with instant settlement,
              ensuring smooth transactions across borders.
            </p>
          </div>
          <div className="bg-transparent rounded-xl mt-4 flex justify-center">
            <Image
              src="/globalpaym.svg"
              alt="Global Payments"
              width={360}
              height={343}
              className="p-[10px] w-[85%] md:w-auto"
            />
          </div>
        </div>

        {/* Card 2 */}
        <div className="border border-gray-300 p-[24px] w-full md:w-[519px] rounded-3xl">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <Image src="/bankvec.svg" alt="bank" width={26} height={21} />
              <p className="text-[24px] font-medium text-black">
                Banking as a Service
              </p>
            </div>
            <p className="text-[16px] md:text-[18px] text-gray-600 font-normal">
              Issue virtual and physical cards effortlessly, securely hold and
              manage funds, and provide financial services at scale.
            </p>
          </div>
          <div className="bg-transparent rounded-xl mt-4 flex justify-center">
            <Image
              src="/globalpaym.svg"
              alt="Banking Services"
              width={360}
              height={343}
              className="p-[10px] w-[85%] md:w-auto"
            />
          </div>
        </div>

        {/* Card 3 */}
        <div className="border border-gray-300 p-[24px] w-full md:w-[519px] rounded-3xl">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <Image src="/globevec.svg" alt="globe" width={22} height={22} />
              <p className="text-[24px] font-medium text-black">
                Scalable Infrastructure
              </p>
            </div>
            <p className="text-[16px] md:text-[18px] text-gray-600 font-normal">
              Built to handle millions of transactions securely without latency
              or limits.
            </p>
          </div>
          <div className="bg-transparent rounded-xl mt-4 flex justify-center">
            <Image
              src="/globalpaym.svg"
              alt="Scalability"
              width={360}
              height={343}
              className="p-[10px] w-[85%] md:w-auto"
            />
          </div>
        </div>

        {/* Card 4 */}
        <div className="border border-gray-300 p-[24px] w-full md:w-[519px] rounded-3xl">
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <Image src="/bankvec.svg" alt="bank" width={26} height={21} />
              <p className="text-[24px] font-medium text-black">
                Risk & Compliance
              </p>
            </div>
            <p className="text-[16px] md:text-[18px] text-gray-600 font-normal">
              Enterprise-grade fraud detection, monitoring, and compliance
              tooling.
            </p>
          </div>
          <div className="bg-transparent rounded-xl mt-4 flex justify-center">
            <Image
              src="/globalpaym.svg"
              alt="Risk & Compliance"
              width={360}
              height={343}
              className="p-[10px] w-[85%] md:w-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
