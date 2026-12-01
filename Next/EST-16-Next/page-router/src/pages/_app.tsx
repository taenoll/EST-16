
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import type { NextPage } from "next";
import type { ReactElement, ReactNode } from "react";
import GlobalLayout from "@/components/GlobalLayout";

// global layout settings

export type NextPageWithLayout<P = object> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

export default function App({ Component, pageProps }: AppPropsWithLayout) {

  const getLayout = Component.getLayout ?? ((page)=>page);

  return (
    <>
      <GlobalLayout>
        { getLayout(<Component {...pageProps} />) }
      </GlobalLayout>
    </>
  )
}
