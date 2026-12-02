import "./globals.css";
import React from "react";
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <React.Fragment>
      <GoogleAnalytics gaId={"G-XJD2NXR9T0"} />
      {children}
    </React.Fragment>
  )
}
