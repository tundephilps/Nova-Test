import { useState } from "react";
import type { ReactNode } from "react";

import { FaChevronDown, FaSearch } from "react-icons/fa";
import Celo from "../../public/Celo.png";
import Ton from "../../public/Ton.png";
import Bnb from "../../public/Bnb.png";
import Wallet from "../../public/Wallet.png";
import Rain from "../../public/Rain.png";
import Other from "../../public/Other.png";
import Meta from "../../public/Meta.png";

type ItemProps = {
  icon: ReactNode;
  text: string;
  onClick?: () => void;
};

type Token = {
  icon: string;
  text: string;
};

type WalletOption = {
  icon: string;
  text: string;
};

const DropdownItem = ({ icon, text, onClick }: ItemProps) => (
  <div
    onClick={onClick}
    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer text-sm"
  >
    {icon}
    <span className="text-[#013941]">{text}</span>
  </div>
);

const WalletItem = ({ icon, text, onClick }: ItemProps) => (
  <div
    onClick={onClick}
    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer text-sm"
  >
    {icon}
    <span className="text-[#013941]">{text}</span>
  </div>
);

const CryptotoCash = () => {
  const [showTokenDropdown, setShowTokenDropdown] = useState<boolean>(false);
  const [showWalletDropdown, setShowWalletDropdown] = useState<boolean>(false);

  const [selectedToken, setSelectedToken] = useState<Token>({
    icon: Celo,
    text: "USDT - CELO",
  });

  const [selectedWallet, setSelectedWallet] = useState<WalletOption | null>(
    null
  );

  const tokens: Token[] = [
    { icon: Celo, text: "USDT - CELO" },
    { icon: Ton, text: "USDT - TON" },
    { icon: Bnb, text: "USDT - BNB" },
  ];

  const wallets: WalletOption[] = [
    { icon: Meta, text: "MetaMask" },
    { icon: Rain, text: "Rainbow" },
    { icon: Wallet, text: "WalletConnect" },
    {
      icon: Other,
      text: "Other Crypto Wallets (Binance, Coinbase, Bybit etc)",
    },
  ];

  const handleTokenSelect = (token: Token) => {
    setSelectedToken(token);
    setShowTokenDropdown(false);
  };

  const handleWalletSelect = (wallet: WalletOption) => {
    setSelectedWallet(wallet);
    setShowWalletDropdown(false);
  };

  return (
    <div className="w-full mx-auto bg-white space-y-4 relative">
      {/* You Pay */}
      <div className="border border-[#E0E0E0] rounded-xl p-4">
        <p className="text-base text-[#828282] mb-1">You pay</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-[#000E10]">1.00</span>

          <button
            type="button"
            onClick={() => setShowTokenDropdown((prev) => !prev)}
            className="flex items-center gap-2 bg-[#F7F7F7] border border-[#E0E0E0] px-3 py-1.5 rounded-full text-base"
          >
            <img
              src={selectedToken.icon}
              alt={selectedToken.text}
              className="w-5 h-5"
            />
            <span className="text-[#013941]">{selectedToken.text}</span>
            <FaChevronDown className="text-xs" />
          </button>
        </div>

        {showTokenDropdown && (
          <div className="mt-3 border border-[#E0E0E0] w-80 absolute right-0 bg-white rounded-xl p-3 space-y-2 z-10">
            <div className="relative">
              <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3 text-[#828282]" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-9 border border-[#E0E0E0] rounded-full px-3 py-2 text-sm text-[#013941] outline-none"
              />
            </div>
            {tokens.map((token, index) => (
              <DropdownItem
                key={index}
                icon={
                  <img src={token.icon} alt={token.text} className="w-6 h-6" />
                }
                text={token.text}
                onClick={() => handleTokenSelect(token)}
              />
            ))}
          </div>
        )}
      </div>

      {/* You Receive */}
      <div className="border border-[#E0E0E0] rounded-xl p-4">
        <p className="text-base text-[#828282] mb-1">You receive</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-[#000E10]">1.00</span>

          <button
            type="button"
            className="flex items-center gap-2 border border-[#E0E0E0] bg-[#F7F7F7] px-3 py-1.5 rounded-full text-base"
          >
            <span className="text-[#013941]">🇳🇬 NGN</span>
            <FaChevronDown className="text-xs" />
          </button>
        </div>
      </div>

      {/* Pay From */}
      <p className="text-sm text-[#013941] mb-1 font-semibold">Pay from</p>

      <div className="border border-[#E0E0E0] rounded-full p-4 relative">
        <button
          type="button"
          onClick={() => setShowWalletDropdown((prev) => !prev)}
          className="w-full flex items-center justify-between text-sm text-[#013941]"
        >
          {selectedWallet ? (
            <div className="flex items-center gap-2">
              <img
                src={selectedWallet.icon}
                alt={selectedWallet.text}
                className="w-5 h-5"
              />
              <span>{selectedWallet.text}</span>
            </div>
          ) : (
            <span>Select an option</span>
          )}
          <FaChevronDown className="text-xs" />
        </button>

        {showWalletDropdown && (
          <div className="absolute left-0 right-0 max-w-md mx-auto top-full mt-2 bg-white border border-[#E0E0E0] rounded-xl shadow-md p-2 z-10">
            {wallets.map((wallet, index) => (
              <WalletItem
                key={index}
                icon={
                  <img
                    src={wallet.icon}
                    alt={wallet.text}
                    className="w-6 h-6"
                  />
                }
                text={wallet.text}
                onClick={() => handleWalletSelect(wallet)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pay To */}
      <p className="text-sm text-[#013941] mb-1 font-semibold">Pay to</p>
      <div className="border p-4 border-[#E0E0E0] rounded-full">
        <button
          type="button"
          className="w-full flex items-center justify-between text-sm text-[#013941]"
        >
          Select an option
          <FaChevronDown className="text-xs" />
        </button>
      </div>

      {/* CTA */}
      <button
        type="button"
        className="w-full cursor-pointer hover:bg-[#013941]/90 bg-[#013941] text-white py-3 rounded-full font-medium"
      >
        Convert now
      </button>
    </div>
  );
};

export default CryptotoCash;
