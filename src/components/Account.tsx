import { useConnection, useDisconnect, useEnsAvatar, useEnsName } from "wagmi";

export function Account() {
    const { address } = useConnection()
    const { disconnect } = useDisconnect()
    const { data: ensName } = useEnsName({ address })
    const { data: ensAvatar } = useEnsAvatar({ name: ensName! })

    return (
        <div>
            {ensAvatar && <img alt="ENS Avatar" src={ensAvatar} />}
            {address && <div className="font-bold m-2">{ensName ? `${ensName} (${address})` : address}</div>}
            <button className="border-2 border-blue-500 bg-blue-500 hover:bg-blue-200 px-4 py-2 m-2 hover:cursor-pointer rounded-full" onClick={() => disconnect()}>Disconnect</button>
        </div>
    )
}