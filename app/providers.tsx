"use client";
//@ts-ignore
import "@rainbow-me/rainbowkit/styles.css";
import {getDefaultConfig, RainbowKitProvider, darkTheme} from "@rainbow-me/rainbowkit";
import {WagmiProvider} from "wagmi";
import {mainnet, polygon, optimism, arbitrum, base} from "wagmi/chains";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import dynamic from "next/dynamic";

const config = getDefaultConfig({
    appName: "Next.js PWA App",
    projectId: "2f05ae7f1116030fde2d36508f472bfb",
    chains: [mainnet, polygon, optimism, arbitrum, base],
    ssr: true,
});

const queryClient = new QueryClient();

const matrixTheme = darkTheme({
    accentColor: "#00ff41",
    accentColorForeground: "#000000",
    borderRadius: "small",
    fontStack: "system",
    overlayBlur: "small",
});
const NexusProvider = dynamic(() => import("@/providers/NexusProvider"), {ssr: false});

export function Providers({children}: {children: React.ReactNode}) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider theme={matrixTheme}>
                    <NexusProvider>{children}</NexusProvider>
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
