import Image from "next/image";
export default function Fordev() {
  return (
    <div>
      <div className="flex flex-row gap-5 py-10 px-20">
        <div className="flex flex-col gap-12 w-1/2">
          <div className="flex-col flex gap-4 ">
            <div>
              <p className="text-blue-500"> API & DEVELOPER</p>
              <p className="text-white font-semibold text-[64px]">
                {" "}
                Seamless Integration with Powerful Developer Tools
              </p>
              <p className="text-white font-thin text-[18px]">
                Integrate Finech effortlessly with our developer-friendly APIs,
                designed for speed, security, and scalability.
              </p>
            </div>
            <div className=" rounded-xl flex items-center w-fit">
              <button className="bg-[rgb(9,113,218)] text-white px-6 py-2 text-[14px] rounded-xl">
                Explore API Docs
              </button>
            </div>
          </div>

          <div className="text-white flex flex-col gap-5 ">
            <div>
              {" "}
              <p> RESTful APIs & Web-hooks</p>{" "}
            </div>
            <div>
              {" "}
              <p> SDKs for multiple Languages</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p> Sandbox for Testing</p>{" "}
            </div>
          </div>
        </div>
        <div className="py-4 align-center w-1/2">
          <Image src="/dev.svg" alt="API DOC" width={400} height={400} />
        </div>
      </div>
    </div>
  );
}
