import appCss from '@/styles.css?url';
import ownerCss from '@/styles/owner-preview.css?url';
export function AlfieInstallDemoSlot() {
  // OWNER: the supplied animation runs unchanged in an isolated document, with presentation-only brass theming.
  // No application backend is connected by this mount.
  const doc=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="/owner/"><link rel="stylesheet" href="${appCss}"><link rel="stylesheet" href="${ownerCss}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap"></head><body class="owner-demo-body"><div data-alfie-instruction-mount></div><script src="instruction-anim.js"></script><script>document.addEventListener('DOMContentLoaded',function(){var button=document.getElementById('anim-toggle-play');if(matchMedia('(prefers-reduced-motion: reduce)').matches&&button)button.click();document.addEventListener('visibilitychange',function(){var pause=document.querySelector('.icon-pause');if(document.hidden&&pause&&pause.style.display!=='none'&&button)button.click();});});</script></body></html>`;
  return <div className="alfie-theme" data-owner-slot="alfie-install-demo"><iframe title="Alfie installation walkthrough and versioned download" className="owner-iframe" srcDoc={doc} sandbox="allow-scripts allow-same-origin allow-downloads allow-popups allow-popups-to-escape-sandbox" /></div>;
}
