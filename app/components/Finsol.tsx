export default function Finsol() {
  return (
    <div className="w-full flex flex-col py-10 u-gradient-bg items-center">
      <div className="rounded-2xl p-10 items-center w-full flex flex-col items-center">
        {/* Header Section */}
        <div className="flex flex-col items-center text-white text-center justify-center w-full min-h-[40vh]">
          <p className="primary-text font-semibold text-[16px]">
            FINANCE SOLUTION
          </p>
          <div className="flex flex-col gap-[12px]">
            <h2 className="text-[32px] md:text-[48px] font-medium text-white leading-tight">
              Ready to Scale Your Payments?
            </h2>
            <p className="text-white text-[16px] md:text-[18px] max-w-[90%] md:max-w-[628px]">
              Join thousands of businesses worldwide using Finech to simplify
              transactions, enhance security, and drive growth.
            </p>
          </div>
        </div>

        {/* Email Input Box — centered properly */}
        <div className="flex justify-center items-center mt-6 w-full max-w-[596px]">
          <div className="bg-white p-1 rounded-2xl flex items-center gap-2 w-full">
            <input
              type="email"
              placeholder="Send your email"
              className="px-2 py-1 text-sm outline-none w-full"
            />
            <button className="bg-[rgb(9,113,218)] text-white px-5 py-2 text-[14px] rounded-xl">
              Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
