import Image from "next/image";
export default function HeroCart() {
  return (
    <div className="flex flex-row gap-5 py-10 px-20">
      <div className="flex flex-col gap-12 w-1/2">
        <div className="flex-col flex gap-4 ">
          <div>
            <p className="primary-text text-[16px] font-semibold">
              {" "}
              Finance Solution{" "}
            </p>
            <p className="text-white font-semibold text-[64px]">
              {" "}
              Empowering the Next Generation of Financial Infrastructure,
              Designed for You
            </p>
            <p className="text-white font-thin text-[18px]">
              {" "}
              Powerful APIs and seamless integrations to help businesses move
              money, manage risk, and scale globally.{" "}
            </p>
          </div>
          <div className="bg-white  p-1 rounded-xl flex items-center gap-2 w-fit">
            <input
              type="email"
              placeholder="Send your email"
              className="px-2 py-1 text-sm  outline-none focus:border-gray-800"
            />
            <button className="primary px-6 py-2 text-[14px] rounded-xl">
              Talk to Sales
            </button>
          </div>
        </div>

        <div className="text-white ">
          <p> Partners in financial Success</p>
          <div className="flex flex-row gap-5">
            {" "}
            <Image
          src="/slacklogo.svg"
          alt="Slack"
          width={40}
          height={40}
        />
           <Image
          src="/amazonlogo.svg"
          alt="Amazon"
          width={40}
          height={40}
        />   <Image
          src="/dropboxlogo.svg"
          alt="drp[box"
          width={40}
          height={40}
        />
   <Image
          src="/loomlogo.svg"
          alt="Loom"
          width={40}
          height={40}
        />
          </div>
        </div>
      </div>
      <div className="py-4">
        <Image
          src="/hero.svg"
          alt="Banking as a Service"
          width={400}
          height={400}
        />
      </div>
    </div>
  );
}
