/* Cognis site analytics: PostHog in cookieless mode.
 * No cookies or browser storage, no IP addresses kept (both also set in the
 * PostHog project), no session recording, no autocapture of clicks or inputs.
 * Records page views (with the referrer and UTM tags PostHog reads from the
 * URL) and one event when the contact or newsletter form is sent, so we can
 * see where enquiries come from. The key below is PostHog's public project
 * token, made to be embedded in web pages. */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init('phc_nnWvuvgbEwthkkqGg3WPvXUTMEEH3YN9rPJRjwr6Sn5C', {
  api_host: 'https://us.i.posthog.com',
  cookieless_mode: 'always',
  person_profiles: 'identified_only',
  autocapture: false,
  disable_session_recording: true,
  disable_surveys: true,
  capture_pageview: true,
  capture_pageleave: true
});

document.addEventListener('submit', function (e) {
  var form = e.target;
  if (!form || (form.getAttribute('action') || '').indexOf('/api/form') === -1) return;
  var event = form.id === 'contact-form' ? 'enquiry_submitted' : 'newsletter_signup';
  posthog.capture(event, { page: location.pathname }, { transport: 'sendBeacon' });
}, true);
