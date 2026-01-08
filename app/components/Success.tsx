export default function Success() {
  return (
    <div>
      <div className="flex flex-col w-full bg-gray-200 items-center">
        <div className="flex flex-col items-center text-center justify-center min-h-[40vh]">
          {/* Section label */}
          <p className="primary-text font-semibold text-[16px]">
            SUCCESS STORY
          </p>
          {/* Main heading */}
          <p className="text-[48px] font-semibold text-black">
            How Businesses Thrive with Finech
          </p>
          {/* Section description */}
          <p className="text-gray-600 text-[18px] max-w-xl">
            Join the growing list of companies that trust Finech to power their
            payments, banking, and financial services.
          </p>
        </div>

        {/* Cards container */}
        <div className="flex flex-row gap-6">
          <div className="flex flex-col gap-9">
            {/* Card 1 */}
            <div className="h-115 w-102.5 bg-white text-black rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  Managing enterprise transactions at scale requires
                  reliability. Finech’s uptime and monitoring make them the
                  perfect partner.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="h-115 w-102.5 bg-black text-white rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  Managing enterprise transactions at scale requires
                  reliability. Finech’s uptime and monitoring make them the
                  perfect partner.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-9">
            {/* Card 3 */}
            <div className="h-115 w-102.5 bg-white text-black rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  Managing enterprise transactions at scale requires
                  reliability. Finech delivers without limits.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="h-115 w-102.5 bg-white text-black rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  Compliance, speed, and scale — handled without extra
                  engineering cycles.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-9">
            {/* Card 5 */}
            <div className="h-115 w-102.5 bg-black text-white rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  Fraud detection that actually works in real-time changed the
                  way we handle risk.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div className="h-115 w-102.5 bg-white text-black rounded-2xl hover:bg-black hover:text-white transition-colors">
              <div className="h-full flex flex-col justify-between p-7">
                <p className="text-[24px]">
                  We plugged in banking infra without rewriting our core
                  product.
                </p>
                <div className="flex flex-row">
                  <div className="flex flex-col">
                    <div className="rounded-[50px] bg-gray-500 w-12 h-12"></div>
                    <p className="font-medium text-[18px]">Frances Swann</p>
                    <p className="font-medium text-[14px]">CEO of Toggl</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
