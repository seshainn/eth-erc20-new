import { useConnect, useConnectors } from "wagmi";
export function WalletOptions() {
    const { connect } = useConnect()
    const connectors = useConnectors()
    return connectors.map((connector) => (
        <button className="border-2 border-blue-500 bg-blue-500 hover:bg-blue-200 hover:cursor-pointer px-4 py-2 rounded-full m-2" key={connector.uid} onClick={() => connect({ connector })}>
            {connector.name}
        </button>
    ))
}