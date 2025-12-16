import { useState } from "react";
const CashtoCrypto = () => {
  const [email, setEmail] = useState<string>("");

  return (
    <div className="min-h-screen flex mx-auto justify-center  py-12  bg-white ">
      <div className="w-full  text-center space-y-6">
        {/* Title */}
        <h1 className="text-[32px] font-semibold text-[#013941]">
          Coming Soon!
        </h1>

        {/* Description */}
        <p className="text-[#4F4F4F] text-[20px]">
          Cash to Crypto is almost here.
          <br />
          Enter your email and we’ll let you know the moment it’s live.
        </p>

        {/* Email Field */}
        <div className="text-left space-y-4">
          <label className="text-sm text-[#013941] medium ">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#E0E0E0] rounded-full px-4 py-3 mt-2 text-xs outline-none focus:ring-2 focus:ring-[#003E3E]/20"
          />
        </div>

        {/* Button */}
        <button
          type="button"
          className="w-full cursor-pointer hover:bg-[#013941]/90 bg-[#013941] text-white py-3 rounded-full font-medium mt-8"
        >
          Update me
        </button>
      </div>
    </div>
  );
};

export default CashtoCrypto;
