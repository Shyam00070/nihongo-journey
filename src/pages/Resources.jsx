import react from "react";
import Navbar from "../components/Navbar";

function Resources() {
  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      <Navbar />
      <div className="py-8 px-12">
        <h1 className="text-xl font-bold mb-4 text-[#B83A3A]">
          日本語の旅 · Resources
        </h1>
        <h1 className="text-6xl font-bold mb-4 text-[#b3aeae] tracking-wide">
          Resources
        </h1>
        <p className="text-lg mb-4 mt-8 text-[#9A918B]">
          Here are some useful resources to help you on your Japanese learning journey.
        </p>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-md font-bold text-[#252220] bg-[#FFFEFC] px-4 py-3 rounded-3xl border border-[#E8E2DA]">
                5 Resources
            </h1>
          </div>
        </div>
        <div className="mb-6 p-4 bg-[#FFFEFC] rounded-xl">
          <h2 className="text-xl font-semibold mb-2 text-[#B83A3A]">
            Resource 1
            </h2>
            <div className="flex items-center justify-between ">
                <h1 className="text-3xl mb-2 font-bold text-[#b3aeae]">
                    Resource Title
                </h1>
            </div>
            <p className="text-[#252220] text-lg">
                Description of the resource.
            </p>
        </div>
        <div className="mb-6 p-4 bg-[#FFFEFC] rounded-xl">
          <h2 className="text-xl font-semibold mb-2 text-[#B83A3A]">
            Resource 2
            </h2>
            <div className="flex items-center justify-between ">
                <h1 className="text-3xl mb-2 font-bold text-[#b3aeae]">
                    Resource Title
                </h1>
            </div>
            <p className="text-[#252220] text-lg">
                Description of the resource.
            </p>
        </div>
      </div>
    </div>
  );
}

export default Resources;