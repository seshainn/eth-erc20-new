import { useState } from "react";
import { useWriteContract } from "wagmi";
import { TOKEN_ABI, TOKEN_ADDRESS } from "./constants";

const MintToken = () => {
    const [amount, setAmount] = useState("")
    const {writeContract, data, isPending, error, isError} = useWriteContract()
    const handleMint = () => {
        if (!amount) return;

        writeContract({
        address: TOKEN_ADDRESS,
        abi: TOKEN_ABI,
        functionName: "mint",
        args: [BigInt(amount)],
        });
    }
    return (
        <div>
            <h1 className="font-bold">Mint Tokens</h1>
            <input 
            type="number" 
            placeholder="Amount" 
            value={amount} 
            className="border border-blue-500 bg-blue-200 px-2 py-1 rounded-sm"
            onChange={
                (e) => {setAmount(e.target.value)}
            } 
            />
            <button disabled={isPending} onClick={handleMint}
            className="ml-4 border border-blue-600 bg-blue-500 rounded-full text-center px-4 py-1 hover:bg-blue-200"
            >{isPending ? "Minting ... " : "Mint"}</button>
            {data && <p>Transaction: {data}</p>}
            {isError && <p className="text-red-500">Error: {error?.message}</p>}
        </div>
    )
}

export default MintToken