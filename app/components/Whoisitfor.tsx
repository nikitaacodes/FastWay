import Image from "next/image";
export default function Whoisitfor() {
  return (
    <div className="flex flex-col py-25 pr-[80px] pl-[80px] gap-[4px] ">
      <div className="gap-[80px] flex flex-col  justify-center  text-center">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center justify-center w-full min-h-[40vh]">
          <p className="primary-text font-semibold text-[16px]">
            WHO IS IT FOR?
          </p>
          <div className="flex flex-col gap-[12px]">
            <p className="text-[32px] md:text-[48px] font-medium text-black leading-tight">
              Financial Solutions for Every Industry{" "}
            </p>
            <p className="text-gray-600 text-[16px] md:text-[18px] max-w-[90%] md:max-w-[628px]">
              Our platform empowers you to handle transactions, streamline
              operations, and integrate financial services seamlessly.{" "}
            </p>
          </div>
        </div>

        {/* Carts  */}
        <div className=" flex flex-row gap-6 justify-center w-full h-[428px]">
          <div className="gap-6 flex flex-row"></div>

          <div className="border  px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
            <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
            <div className=" text-start">
              <p className="text-[24px] text-white font-medium">
                For Enterprises
              </p>
              <p className="text-[18px] text-white font-regular">
                Custom financial solutions to optimize operations at scale{" "}
              </p>
            </div>
          </div>

          <div className="border  px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
            <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
            <div className=" text-start">
              <p className="text-[24px] text-white font-medium">
                For Enterprises
              </p>
              <p className="text-[18px] text-white font-regular">
                Custom financial solutions to optimize operations at scale{" "}
              </p>
            </div>
          </div>

          <div className="border  px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
            <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
            <div className=" text-start">
              <p className="text-[24px] text-white font-medium">
                For Fintech Startups
              </p>
              <p className="text-[18px] text-white font-regular">
                Build your own banking solutions with ease
              </p>
            </div>
          </div>

          <div className="border  px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
            <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
            <div className=" text-start">
              <p className="text-[24px] text-white font-medium">
                For Enterprises
              </p>
              <p className="text-[18px] text-white font-regular">
                Custom financial solutions to optimize operations at scale{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
