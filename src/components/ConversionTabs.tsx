import { useState } from "react";
import CryptotoCash from "./CryptotoCash";
import CashtoCrypto from "./CashtoCrypto";
import CryptoToFiatLoan from "./CryptoToFiatLoan";

type TabKey = "cryptoToCash" | "cashToCrypto" | "cryptoToFiatLoan";

const tabs: { key: TabKey; label: string }[] = [
  { key: "cryptoToCash", label: "Crypto to cash" },
  { key: "cashToCrypto", label: "Cash to crypto" },
  { key: "cryptoToFiatLoan", label: "Crypto to fiat loan" },
];
76;

const ConversionTabs = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("cryptoToCash");

  return (
    <div className="w-full py-12  bg-white">
      {/* Tabs */}
      <div className="bg-[#F2F2F2] rounded-full p-1 flex max-w-sm mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 text-sm font-medium rounded-full transition
                ${
                  isActive
                    ? "bg-[#013941] text-white"
                    : "text-[#828282] hover:text-gray-700"
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-6 max-w-lg mx-auto">
        {activeTab === "cryptoToCash" && <CryptotoCash />}
        {activeTab === "cashToCrypto" && <CashtoCrypto />}
        {activeTab === "cryptoToFiatLoan" && <CryptoToFiatLoan />}
      </div>
    </div>
  );
};

export default ConversionTabs;
