import { Button } from '@/components/ui/button';
import contactMarkup from '@/owner/contact-form-markup.html?raw';
export function ContactFormSlot() {
  // OWNER: mount the original contact.js submission logic here after configuring and reviewing your live service.
  // Fields and consent content are retained from the supplied HTML; no network request is made in this frontend build.
  return <div className="glass-panel owner-contact" data-owner-slot="contact-form"><form id="contact-form" onSubmit={event=>event.preventDefault()}><div dangerouslySetInnerHTML={{__html:contactMarkup}} /><Button variant="brass" type="submit" className="w-full" disabled>Send Message</Button><p className="owner-preview-note">Contact submission is not active on this preview. Email <a className="text-primary" href="mailto:lawglitch@outlook.com">lawglitch@outlook.com</a> to get in touch.</p></form></div>;
}
