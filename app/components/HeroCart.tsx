import Image from "next/image";

export default function HeroCart() {
  return (
    <div className="u-gradient-bg w-full">
      <div className="w-full flex flex-col md:flex-row md:justify-between md:items-center gap-[24px] pt-[40px] pb-10">
        {/* Text Section */}
        <div className="px-15 md:px-[80px] flex flex-col gap-6 w-full md:w-[628px]">
          <p className="primary-text text-[16px] font-semibold">
            Finance Solution
          </p>
          <p className="text-white font-semibold text-[40px] md:text-[64px] leading-tight">
            Empowering the Next Generation of Financial Infrastructure, Designed
            for You
          </p>
          <p className="text-white font-thin text-[16px] md:text-[18px]">
            Powerful APIs and seamless integrations to help businesses move
            money, manage risk, and scale globally.
          </p>

          {/* Email Input Box */}
          <div className="bg-white p-1 rounded-xl flex items-center gap-2 w-fit">
            <Image src="/mailvec.svg" alt="mail" width={24} height={24} />
            <input
              type="email"
              placeholder="Send your email"
              className="px-2 py-1 text-sm outline-none focus:border-gray-800"
            />
            <button className="primary px-6 py-2 text-[14px] rounded-xl">
              Talk to Sales
            </button>
          </div>

          {/* Partners Section */}
          <div className="text-white flex flex-col gap-6 mt-8">
            <p className="text-[18px] font-medium">
              Partners in financial Success
            </p>
            <div className="flex flex-row  gap-6 md:gap-10">
              <Image src="/slacklogo.svg" alt="Slack" width={100} height={40} />
              <Image
                src="/amazonlogo.svg"
                alt="Amazon"
                width={90}
                height={40}
              />
              <Image
                src="/dropboxlogo.svg"
                alt="Dropbox"
                width={110}
                height={40}
              />
              <Image src="/loomlogo.svg" alt="Loom" width={100} height={40} />
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full flex justify-center md:w-[628px] md:h-auto mt-10 md:mt-0">
          <Image
            src="/hero.svg"
            alt="Banking as a Service"
            width={500}
            height={600}
            className="w-[90%] md:w-[584px]"
          />
        </div>
      </div>
    </div>
  );
}
