import { useEffect } from "react";
import { useTrackingSettings } from "@/hooks/useTrackingSettings";

// Validation patterns for tracking IDs
const TRACKING_PATTERNS = {
  facebookPixel: /^[0-9]{10,20}$/,
  googleAnalytics: /^G-[A-Z0-9]{8,12}$/,
  gtm: /^GTM-[A-Z0-9]{6,10}$/,
};

const isValidFacebookPixel = (id: string | null): boolean => {
  return id !== null && TRACKING_PATTERNS.facebookPixel.test(id);
};

const isValidGoogleAnalytics = (id: string | null): boolean => {
  return id !== null && TRACKING_PATTERNS.googleAnalytics.test(id);
};

const isValidGTM = (id: string | null): boolean => {
  return id !== null && TRACKING_PATTERNS.gtm.test(id);
};

const TrackingScripts = () => {
  const { data: settings } = useTrackingSettings();

  useEffect(() => {
    if (!settings) return;

    // Facebook Pixel - only inject if valid format
    if (isValidFacebookPixel(settings.facebook_pixel_id)) {
      const existingPixel = document.getElementById("fb-pixel");
      if (!existingPixel) {
        const script = document.createElement("script");
        script.id = "fb-pixel";
        // Use safer approach with proper escaping
        const pixelId = settings.facebook_pixel_id!;
        script.textContent = `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', ${JSON.stringify(pixelId)});
          fbq('track', 'PageView');
        `;
        document.head.appendChild(script);
      }
    }

    // Google Analytics - only inject if valid format
    if (isValidGoogleAnalytics(settings.google_analytics_id)) {
      const existingGA = document.getElementById("ga-script");
      if (!existingGA) {
        const gaId = settings.google_analytics_id!;
        
        const gaScript = document.createElement("script");
        gaScript.id = "ga-script";
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(gaScript);

        const gaInit = document.createElement("script");
        gaInit.textContent = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(gaId)});
        `;
        document.head.appendChild(gaInit);
      }
    }

    // Google Tag Manager - only inject if valid format
    if (isValidGTM(settings.gtm_id)) {
      const existingGTM = document.getElementById("gtm-script");
      if (!existingGTM) {
        const gtmId = settings.gtm_id!;
        const gtmScript = document.createElement("script");
        gtmScript.id = "gtm-script";
        gtmScript.textContent = `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(i)+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer',${JSON.stringify(gtmId)});
        `;
        document.head.appendChild(gtmScript);
      }
    }
  }, [settings]);

  return null;
};

export default TrackingScripts;