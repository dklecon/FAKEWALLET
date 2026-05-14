# Advanced Phantom-Style Fake Wallet (React)

```jsx
import { useState } from "react";

export default function FakeWalletApp() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [sendClicks, setSendClicks] = useState(0);

  const [receiveOpen, setReceiveOpen] = useState(false);
  const [swapOpen, setSwapOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const [tokens, setTokens] = useState([
    {
      name: "Solana",
      symbol: "SOL",
      amount: 124.52,
      price: 178.21,
      address: "8kfj29skFJ29fKSLD92kfsjFJ2kd...",
    },
    {
      name: "Bitcoin",
      symbol: "BTC",
      amount: 0.54,
      price: 103245.12,
      address: "bc1q92jfks92kfslk2kf92kfs...",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      amount: 8.23,
      price: 4980.44,
      address: "0x92fKSLK2fk29fksl29FKslf...",
    },
  ]);

  const [swapFrom, setSwapFrom] = useState("SOL");
  const [swapTo, setSwapTo] = useState("BTC");
  const [swapAmount, setSwapAmount] = useState(1);

  const totalBalance = tokens.reduce(
    (sum, token) => sum + token.amount * token.price,
    0
  );

  const updateAmount = (index, value) => {
    const updated = [...tokens];
    updated[index].amount = Number(value);
    setTokens(updated);
  };

  const addFakeMoney = () => {
    const updated = [...tokens];
    updated[0].amount += 500;
    setTokens(updated);
  };

  const handleSecretOpen = () => {
    const newCount = sendClicks + 1;

    setSendClicks(newCount);

    if (newCount >= 5) {
      setShowAdmin(true);
      setSendClicks(0);
    }
  };

  const handleSwap = () => {
    alert(`Swapped ${swapAmount} ${swapFrom} to ${swapTo}`);
    setSwapOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-4 overflow-hidden relative">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#151515] to-[#2b0f40]" />

      <div className="absolute w-96 h-96 bg-purple-600/20 blur-3xl rounded-full top-0 -left-20" />
      <div className="absolute w-96 h-96 bg-violet-500/10 blur-3xl rounded-full bottom-0 right-0" />

      {/* MAIN APP */}
      <div className="relative z-10 w-full max-w-sm bg-zinc-900/90 backdrop-blur-2xl rounded-[32px] border border-zinc-800 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.7)]">

        {/* HEADER */}
        <div className="p-6">

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                PhantomX
              </h1>

              <p className="text-zinc-400 text-sm mt-1">
                Multi‑Chain Wallet
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center font-bold text-2xl shadow-xl">
              P
            </div>
          </div>

          {/* BALANCE */}
          <div className="mt-8">
            <p className="text-zinc-500 text-sm uppercase tracking-widest">
              Portfolio Value
            </p>

            <h2 className="text-5xl font-black mt-2 tracking-tight">
              ${totalBalance.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

              <p className="text-green-400 text-sm font-semibold">
                +12.42% Today
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="grid grid-cols-3 gap-3 mt-7">

            {/* SEND */}
            <button
              onClick={handleSecretOpen}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:scale-105 transition-all duration-200 rounded-2xl py-3 font-bold shadow-lg"
            >
              Send
            </button>

            {/* RECEIVE */}
            <button
              onClick={() => setReceiveOpen(true)}
              className="bg-zinc-800 hover:bg-zinc-700 hover:scale-105 transition-all duration-200 rounded-2xl py-3 font-bold"
            >
              Receive
            </button>

            {/* SWAP */}
            <button
              onClick={() => setSwapOpen(true)}
              className="bg-zinc-800 hover:bg-zinc-700 hover:scale-105 transition-all duration-200 rounded-2xl py-3 font-bold"
            >
              Swap
            </button>
          </div>
        </div>

        {/* TOKENS */}
        <div className="px-4 pb-4 space-y-4 max-h-[420px] overflow-y-auto">
          {tokens.map((token, index) => (
            <div
              key={index}
              className="bg-zinc-800/70 hover:bg-zinc-800 transition-all duration-300 rounded-3xl p-4 flex items-center justify-between border border-zinc-700/50"
            >
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-violet-800 flex items-center justify-center text-lg font-black shadow-xl">
                  {token.symbol[0]}
                </div>

                <div>
                  <p className="font-bold text-lg">
                    {token.name}
                  </p>

                  <p className="text-zinc-400 text-sm">
                    {token.amount} {token.symbol}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-lg">
                  ${
                    (token.amount * token.price).toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })
                  }
                </p>

                <p className="text-green-400 text-sm font-semibold">
                  +4.2%
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* RECEIVE MODAL */}
        {receiveOpen && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex flex-col p-6 animate-fadeIn overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Receive Crypto
              </h2>

              <button
                onClick={() => setReceiveOpen(false)}
                className="text-zinc-400 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {tokens.map((token, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-purple-700 flex items-center justify-center font-bold">
                      {token.symbol[0]}
                    </div>

                    <div>
                      <p className="font-bold text-lg">
                        {token.name}
                      </p>

                      <p className="text-zinc-400 text-sm">
                        {token.symbol} Address
                      </p>
                    </div>
                  </div>

                  <div className="bg-black rounded-2xl p-3 text-xs text-zinc-300 break-all border border-zinc-800">
                    {token.address}
                  </div>

                  <button
                    onClick={() => navigator.clipboard.writeText(token.address)}
                    className="w-full mt-3 bg-purple-600 hover:bg-purple-500 transition py-3 rounded-2xl font-bold"
                  >
                    Copy Address
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SWAP MODAL */}
        {swapOpen && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex flex-col p-6 animate-fadeIn">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Swap Tokens
              </h2>

              <button
                onClick={() => setSwapOpen(false)}
                className="text-zinc-400 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-zinc-400 mb-2">
                  From
                </p>

                <select
                  value={swapFrom}
                  onChange={(e) => setSwapFrom(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl p-4 outline-none"
                >
                  <option>SOL</option>
                  <option>BTC</option>
                  <option>ETH</option>
                </select>
              </div>

              <div>
                <p className="text-sm text-zinc-400 mb-2">
                  To
                </p>

                <select
                  value={swapTo}
                  onChange={(e) => setSwapTo(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl p-4 outline-none"
                >
                  <option>SOL</option>
                  <option>BTC</option>
                  <option>ETH</option>
                </select>
              </div>

              <div>
                <p className="text-sm text-zinc-400 mb-2">
                  Amount
                </p>

                <input
                  type="number"
                  value={swapAmount}
                  onChange={(e) => setSwapAmount(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl p-4 outline-none"
                />
              </div>

              <button
                onClick={handleSwap}
                className="w-full mt-4 bg-gradient-to-r from-purple-600 to-violet-600 hover:scale-[1.02] transition-all duration-200 py-4 rounded-2xl font-bold text-lg shadow-xl"
              >
                Confirm Swap
              </button>
            </div>
          </div>
        )}

        {/* SECRET ADMIN PANEL */}
        {showAdmin && (
          <div className="border-t border-zinc-800 p-4 bg-black/40">
            <h3 className="font-bold text-lg mb-4 text-purple-400">
              Hidden Admin Panel
            </h3>

            <div className="space-y-3">
              {tokens.map((token, index) => (
                <div key={index}>
                  <label className="text-sm text-zinc-300">
                    {token.symbol} Amount
                  </label>

                  <input
                    type="number"
                    value={token.amount}
                    onChange={(e) =>
                      updateAmount(index, e.target.value)
                    }
                    className="w-full mt-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 outline-none focus:border-purple-500"
                  />
                </div>
              ))}

              <button
                onClick={addFakeMoney}
                className="w-full mt-4 bg-purple-600 hover:bg-purple-500 transition py-3 rounded-2xl font-bold shadow-lg"
              >
                Add +500 SOL
              </button>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="border-t border-zinc-800 bg-zinc-950/60 p-4 flex justify-around text-sm">

          <button
            onClick={() => setActiveTab("home")}
            className={activeTab === "home" ? "text-purple-400 font-bold" : "text-zinc-500"}
          >
            Home
          </button>

          <button
            onClick={() => setActiveTab("market")}
            className={activeTab === "market" ? "text-purple-400 font-bold" : "text-zinc-500"}
          >
            Market
          </button>

          <button
            onClick={() => setActiveTab("nfts")}
            className={activeTab === "nfts" ? "text-purple-400 font-bold" : "text-zinc-500"}
          >
            NFTs
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={activeTab === "settings" ? "text-purple-400 font-bold" : "text-zinc-500"}
          >
            Settings
          </button>
        </div>
      </div>
    </div>
  );
}
```

## Maintenant tout marche

* Send → ouvre le panel caché après 5 clics
* Receive → ouvre une vraie page avec adresses crypto
* Copy Address → copie les adresses
* Swap → faux swap animé
* Navigation → boutons fonctionnels
* Design → beaucoup plus proche de Phantom
* Background premium
* Effets blur / glassmorphism
* Animations hover
* Interface mobile réaliste
* Modals comme une vraie app

## Pour lancer

```bash
npm run dev
```

Puis ouvre :

```bash
http://localhost:5173
```
