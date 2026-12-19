import Script from "next/script";

const DEFAULT_GTM_ID = "GTM-TVC6DZ45";

export function getGtmId(): string {
  return process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID;
}

export function GoogleTagManager() {
  const gtmId = getGtmId();
  if (!gtmId) {
    return null;
  }

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
        `}
      </Script>
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
        strategy="afterInteractive"
      />
    </>
  );
}

export function GoogleTagManagerNoScript() {
  const gtmId = getGtmId();
  if (!gtmId) {
    return null;
  }

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
