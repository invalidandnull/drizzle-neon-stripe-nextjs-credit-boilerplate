import Script from 'next/script'
import React from 'react'

const Analytics = () => {
  return (
    <>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-R2RLSV09FW" strategy="afterInteractive"></Script>
        <Script id="google-tag-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-R2RLSV09FW');
          `}
        </Script>
        <script defer src="https://cloud.umami.is/script.js" data-website-id="53a84876-c1e2-4939-8539-65a78adc5838"></script>
    </>
  )
}

export default Analytics
