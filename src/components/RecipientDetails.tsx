import { useState } from "react";
import { FaArrowLeft, FaChevronDown } from "react-icons/fa";

const RecipientDetails = () => {
  const [accountNumber, setAccountNumber] = useState<string>("");

  return (
    <div className="min-h-screen max-w-md bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-4 border-b">
        <FaArrowLeft className="cursor-pointer" />
        <h1 className="text-base font-semibold mx-auto pr-6">
          Recipient details
        </h1>
      </div>

      {/* Form */}
      <div className="flex-1 px-5 pt-6 space-y-5">
        {/* Bank */}
        <div>
          <label className="text-sm text-gray-600 mb-2 block">Bank</label>
          <button
            type="button"
            className="w-full flex items-center justify-between border rounded-xl px-4 py-3 text-sm text-gray-500"
          >
            Select an option
            <FaChevronDown className="text-xs" />
          </button>
        </div>

        {/* Account Number */}
        <div>
          <label className="text-sm text-gray-600 mb-2 block">
            Account number
          </label>
          <input
            type="text"
            placeholder="Enter your account number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 text-sm outline-none"
          />
        </div>

        {/* Account Name */}
        <div>
          <label className="text-sm text-gray-600 mb-2 block">
            Account number
          </label>
          <div className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm font-medium text-gray-700">
            ODUTUGA GBEKE
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="px-5 pb-6">
        <button
          type="button"
          className="w-full bg-[#003E3E] text-white py-3 rounded-full font-medium"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default RecipientDetails;
