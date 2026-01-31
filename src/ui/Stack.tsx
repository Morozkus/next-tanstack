"use client"

import { CSSProperties, FC, PropsWithChildren } from "react";


export const XStack: FC<PropsWithChildren<CSSProperties>> = ({children, ...props}) => {
    return <div style={{display: "flex", flexDirection: "row", ...props}}>
        {children}
    </div>
}

export const YStack: FC<PropsWithChildren<CSSProperties>> = ({children, ...props}) => {
    return <div style={{display: "flex", flexDirection: "column", ...props}}>
        {children}
    </div>
}
