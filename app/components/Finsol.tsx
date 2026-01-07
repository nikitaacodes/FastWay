export default function Finsol() {
  return (
    <div className="w-full">
      <div className="rounded-2xl bg-blue-950">
        <div className="flex flex-col items-center text-center justify-center min-h-[40vh]">
          {/* upper headline center text */}
          <p className="text-blue-800 font-semibold text-[18px]">
            FINANCE SOLUTION
          </p>
          <p className="text-[48px] font-semibold text-black">
            Ready to Scale Your Payments?
          </p>
          <p className="text-gray-600 text-[18px] max-w-xl">
            Join thousands of businesses worldwide using Finech to simplify
            transactions, enhance security, and drive growth.
          </p>
        </div>

         <div className="bg-white  p-1 rounded-xl flex items-center gap-2 w-64">
            <input
              type="email"
              placeholder="Send your email"
              className="px-2 py-1 text-sm  outline-none focus:border-gray-800"
            />
            <button className="bg-[rgb(9,113,218)] text-white px-6 py-2 text-[14px] rounded-xl">
              Talk to Sales
            </button>
          </div>
      </div>
    </div>
  );
}
