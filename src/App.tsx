import { WagmiProvider, useConnection} from "wagmi"
import {config} from "../config"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { WalletOptions } from "./components/wallet-options"
import { Account } from "./components/Account"
import MintToken from "./components/MintToken"
import BurnToken from "./components/BurnToken"
import TotalSupply from "./components/TotalSupply"

const queryClient = new QueryClient();

function ConnectWallet() {
  const { isConnected } = useConnection()
  if (isConnected) return <Account />
  return <WalletOptions />
}

function App() {

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ConnectWallet />
        <div className="flex flex-col space-y-4 items-center justify-start mt-20">
          <MintToken />
          <BurnToken />
          <TotalSupply />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
