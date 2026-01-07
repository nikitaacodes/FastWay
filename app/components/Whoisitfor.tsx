export default function Whoisitfor() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-center text-center justify-center min-h-[40vh]">
        <p className="primary-text font-semibold text-[16px]">
          WHO IS IT FOR?
        </p>
        <p className="text-[48px] font-medium text-white">
          Financial Solutions for Every Industry
        </p>
        <p className="text-white text-[18px] max-w-xl">
          Our platform empowers you to handle transactions, streamline
          operations, and integrate financial services seamlessly.{" "}
        </p>
      </div>
      <div className="px-10 flex flex-row gap-6 justify-center w-full">
        <div className="border px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
          <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
          <div className=" text-start">
            <p className="text-[24px] text-white font-medium">
              For Market Places
            </p>
            <p className="text-[18px] text-white font-regular">
              Seamless money movement between buyers and sellers{" "}
            </p>
          </div>
        </div>

        <div className="border px-6 border-gray-600 gap-6 rounded-2xl w-75.5 h-107 items-center justify-center flex flex-col ">
          <div className="w-63.5 h-67 rounded-xl bg-gray-600"></div>
          <div className=" text-start">
            <p className="text-[24px] text-white font-medium">
              For Saas Platforms
            </p>
            <p className="text-[18px] text-white font-regular">
              Embeded financial services into your software with minimal effort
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
  );
}
