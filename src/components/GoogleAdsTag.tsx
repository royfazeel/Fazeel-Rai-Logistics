import Script from 'next/script';
import { GOOGLE_ADS_ID } from '@/lib/track';

/**
 * Mount once in the root layout. Loads the Google tag for Google Ads
 * conversion measurement only (account 748-406-9019); Google Analytics is not
 * configured.
 *
 * No consent prompt is shown. The consent defaults are set to granted in the
 * same inline script, before the Google tag is requested, so the ad click
 * identifier is stored and conversions are reported without waiting for a
 * visitor choice. Do not add a consent banner that defaults these to denied
 * or holds back this script: conversions would stop being recorded.
 *
 * The setup above runs as soon as the page is interactive. Google's own
 * library (about 150 KB, and the largest single block of work on a phone
 * while the page loads) is fetched at the visitor's first action: a tap,
 * click, key press, scroll or mouse movement, or five seconds after the page
 * has loaded if they do nothing. The owner agreed to this on 2026-12-23 to
 * keep it out of the page's loading time. Anything sent before the library
 * arrives, a conversion included, waits in `dataLayer` and is delivered when
 * it does, and a contact click is itself a first action. A visitor who leaves
 * within five seconds without touching the page is not seen by Google Ads.
 *
 * A visitor who arrives from an ad is never made to wait. Their address
 * carries the ad click identifier (gclid and its relatives), and the library
 * has to read it before a first tap can move them to another page, so for
 * them it is fetched at once, exactly as it was before this change.
 */
export function GoogleAdsTag() {
  return (
    <Script id="google-ads-tag" strategy="afterInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');
(function(){
  var asked = false, timer = 0, quiet = { capture: true, passive: true };
  var actions = ['pointerdown', 'pointermove', 'touchstart', 'keydown', 'wheel', 'scroll'];
  function load(){
    if (asked) return;
    asked = true;
    clearTimeout(timer);
    actions.forEach(function(name){ window.removeEventListener(name, load, quiet); });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}';
    document.head.appendChild(s);
  }
  function countdown(){ timer = setTimeout(load, 5000); }
  if (/[?&](gclid|gbraid|wbraid|dclid|gclsrc|gad_[a-z]+|_gl)=/.test(window.location.search)) { load(); return; }
  actions.forEach(function(name){ window.addEventListener(name, load, quiet); });
  if (document.readyState === 'complete') countdown();
  else window.addEventListener('load', countdown, { once: true });
})();`}
    </Script>
  );
}
