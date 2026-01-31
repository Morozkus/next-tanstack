"use client"

import { XStack } from '@/src/ui'
import { ErrorBoundary } from 'next/dist/client/components/error-boundary'
import { FC, PropsWithChildren, Suspense } from 'react'

const SuspenseView: FC<PropsWithChildren> = ({children}) => {
  return <ErrorBoundary errorComponent={() =>
        <XStack height={"100dvh"} width={"100dvw"} justifyContent="center" alignItems="center">
          <h1>Error!</h1>
        </XStack>
    }>
        <Suspense fallback={
            <XStack height={"100dvh"} width={"100dvw"} justifyContent="center" alignItems="center">
            <h1>Loading...</h1>
            </XStack>
        }>
            {children}
        </Suspense>
    </ErrorBoundary>
}

export default SuspenseView