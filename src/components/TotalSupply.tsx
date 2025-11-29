import { useReadContract } from "wagmi";
import { TOKEN_ADDRESS, TOKEN_ABI } from "./constants";

export default function TotalSupply() {
  const { data, isLoading, error } = useReadContract({
    address: TOKEN_ADDRESS,
    abi: TOKEN_ABI,
    functionName: "totalSupply",
  });

  // Convert from BigInt to human-readable
  const supply = data ? Number(data) : 0;

  return (
    <div>
      <h2 className="font-bold">Total Supply</h2>

      {isLoading && <p>Loading...</p>}

      {error && (
        <p style={{ color: "red" }}>
          Error fetching supply: {error.message}
        </p>
      )}

      {!isLoading && !error && <p>{supply.toLocaleString()}</p>}
    </div>
  );
}
