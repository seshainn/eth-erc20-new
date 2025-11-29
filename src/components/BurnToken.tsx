import { useState } from "react";
import { useWriteContract } from "wagmi";
import { TOKEN_ADDRESS, TOKEN_ABI } from "./constants";

export default function BurnToken() {
  const [amount, setAmount] = useState("");

  const { writeContract, data, isPending, error, isError } = useWriteContract();

  const handleBurn = () => {
    if (!amount) return;

    writeContract({
      address: TOKEN_ADDRESS,
      abi: TOKEN_ABI,
      functionName: "burn",
      args: [BigInt(amount)],
    });
  };

  return (
    <div>
      <h2 className="font-bold">Burn Tokens</h2>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        className="border border-blue-500 bg-blue-200 px-2 py-1 rounded-sm"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button 
      onClick={handleBurn} 
      disabled={isPending}
      className="ml-4 border border-blue-600 bg-blue-500 rounded-full text-center px-4 py-1 hover:bg-blue-200"
      >
        {isPending ? "Burning..." : "Burn"}
      </button>

      {data && <p>Transaction: {data}</p>}
      {isError && <p className="text-red-500">Error: {error?.message}</p>}
    </div>
  );
}
