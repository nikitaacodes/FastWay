"use client";
import Image from "next/image";
import { useState } from "react";

export default function Fordev() {
  const [open] = useState(false); // keeping client behavior safe if needed later

  return (
    <div className="u-gradient-bg w-full overflow-x-hidden">
      <div className="w-full flex flex-col md:flex-row md:justify-between md:items-center gap-[24px] pt-[40px] pb-10">
        {/* Text Section */}
        <div className="px-15 md:px-[80px] flex flex-col gap-6 w-full md:w-[628px]">
          <p className="primary-text text-[16px] font-semibold">
            API & DEVELOPER
          </p>
          <h1 className="text-white font-semibold text-[40px] md:text-[64px] leading-tight">
            Seamless Integration with Powerful Developer Tools
          </h1>
          <p className="text-white font-thin text-[16px] md:text-[18px]">
            Integrate Finech effortlessly with our developer-friendly APIs,
            designed for speed, security, and scalability.
          </p>

          {/* Email Box */}
          <div className="bg-white p-1 rounded-xl flex items-center gap-2 w-fit mt-2">
            <input
              type="email"
              placeholder="Send your email"
              className="px-2 py-1 text-sm outline-none focus:border-gray-800"
            />
            <button className="primary px-6 py-2 text-[14px] rounded-xl">
              Talk to Sales
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="text-white flex flex-col gap-4 mt-6">
            <div className="flex items-center gap-2">
              <Image src="/apivec.svg" alt="api" width={24} height={24} />
              <p className="text-[18px]">RESTful APIs & Webhooks</p>
            </div>
            <div className="flex items-center gap-2">
              <Image src="/sdkvec.svg" alt="sdk" width={24} height={24} />
              <p className="text-[18px]">SDKs for Multiple Languages</p>
            </div>
            <div className="flex items-center gap-2">
              <Image
                src="/sanboxtesvec.svg"
                alt="sandbox"
                width={24}
                height={24}
              />
              <p className="text-[18px]">Sandbox for Testing</p>
            </div>
          </div>
        </div>

        {/* Image Section stacks below text on mobile */}
        <div className="w-full flex justify-center md:w-[628px] md:h-auto mt-10 md:mt-0">
          <Image
            src="/dev.svg"
            alt="Developer Tools"
            width={500}
            height={600}
            className="w-[90%] md:w-auto"
          />
        </div>
      </div>
    </div>
  );
}
