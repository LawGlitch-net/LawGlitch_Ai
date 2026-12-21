import{i as e,n as t,t as n}from"./jsx-runtime-Cltr0gcK.js";import{t as r}from"./button-B4Vkmigi.js";import{n as i,r as a,t as o,u as s}from"./page-DhH0hYb5.js";import{f as c}from"./index-C2Ie9HR9.js";var l=e(t(),1),u=`

              <div class="form-group">
                <label for="f-name">Full Name <span class="required-star">*</span></label>
                <input type="text" id="f-name" name="name" required placeholder="e.g. Jane Doe" class="contact-input">
                <div class="form-hint">Your legal or business name.</div>
              </div>

              <div class="form-group">
                <label for="f-email">Work Email Address <span class="required-star">*</span></label>
                <input type="email" id="f-email" name="email" required placeholder="jane@company.com" class="contact-input">
                <div class="form-hint">We will send our response and licensing terms here.</div>
              </div>

              <div class="form-group">
                <label for="f-phone">Phone Number <span>(optional)</span></label>
                <input type="tel" id="f-phone" name="phone" placeholder="+1 (555) 000-0000" class="contact-input">
                <div class="form-hint">For urgent enterprise inquiries or scheduled technical calls.</div>
              </div>

              <div class="form-group">
                <label for="f-company">Company / Organisation <span class="required-star">*</span></label>
                <input type="text" id="f-company" name="company" required placeholder="Your company or team name" class="contact-input">
              </div>

              <div class="form-group">
                <label for="f-role">Your Role / Title <span class="required-star">*</span></label>
                <input type="text" id="f-role" name="role" required placeholder="e.g. Head of Engineering, Operations Lead, Founder" class="contact-input">
              </div>

              <div class="form-group">
                <label for="f-usecase">Use Case / Workflow Requirements <span class="required-star">*</span></label>
                <textarea id="f-usecase" name="use_case" required rows="5" placeholder="Tell us about your team's workflow, planned seat count, custom integrations needed, or commercial licensing timeline..." class="contact-textarea"></textarea>
                <div class="form-hint">Specific details help us prepare a tailored proposal.</div>
              </div>

              <!-- Privacy Pledge Box -->
              <div class="owner-notice">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <div>
                  <strong>We respect your privacy:</strong> Zero marketing trackers, zero behavioral profiling, and no third-party data broker sharing. Your submission is used solely to respond to this inquiry.
                </div>
              </div>

              <!-- Consent -->
              <div class="owner-consent">
                <input type="checkbox" id="f-consent" name="consent" required>
                <label for="f-consent">
                  I consent to LawGlitch (operated by Sandipan Dutta) collecting and storing the personal data submitted in this form
                  for the purpose of responding to my enquiry. My data will be handled in accordance with the
                  <a href="/privacy">Privacy Policy</a>.
                  I understand I may withdraw this consent at any time by contacting
                  <a href="mailto:contact@lawglitch.com">contact@lawglitch.com</a>.
                  I acknowledge that submitting this form does not create a contractual obligation on the part of LawGlitch.
                  <span class="required-star">*</span>
                </label>
              </div>

              \r
`,d=n(),f=`https://pxwbumtpnzbbqzqhnsow.supabase.co`,p=`contact_submissions`,m=`sb_publishable_ygJmP8Ua8zjVOS2Sb6oFcg_0U0YzA7L`,h=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),g=e=>/^\+?[0-9\s\-().]{7,20}$/.test(e);function _(){let[e,t]=(0,l.useState)(!1),[n,i]=(0,l.useState)(null),[a,o]=(0,l.useState)(!1),s=(0,l.useRef)(null);(0,l.useEffect)(()=>{a&&s.current?.scrollIntoView({behavior:`smooth`,block:`center`})},[a]);async function c(e){e.preventDefault(),i(null);let n=e.currentTarget,r=e=>n.querySelector(e)?.value.trim()??``,a=n.querySelector(`#f-consent`),s=r(`#f-name`),c=r(`#f-email`),l=r(`#f-phone`)||null,u=r(`#f-company`),d=r(`#f-role`),_=r(`#f-usecase`),v=!!a?.checked;if(!s||!c||!u||!d||!_){i(`Please fill in all required fields.`);return}if(!v){i(`You must accept the consent statement to submit this form.`);return}if(!h(c)){i(`Please enter a valid email address.`);return}if(l&&!g(l)){i(`Please enter a valid phone number.`);return}t(!0);try{let e=await fetch(`${f}/rest/v1/${p}`,{method:`POST`,headers:{"Content-Type":`application/json`,apikey:m,Authorization:`Bearer ${m}`,Prefer:`return=minimal`},body:JSON.stringify({name:s,email:c,phone:l,company:u,role:d,use_case:_,consented_at:new Date().toISOString()})});if(!e.ok){let t=await e.json().catch(()=>({}));i(t?.message||`Something went wrong. Please try again or email us at contact@lawglitch.com.`);return}o(!0),n.reset()}catch{i(`Network error. Please check your connection and try again, or email us at contact@lawglitch.com.`)}finally{t(!1)}}return a?(0,d.jsxs)(`div`,{ref:s,className:`glass-panel owner-contact p-8 text-center`,"data-owner-slot":`contact-form`,children:[(0,d.jsx)(`h3`,{className:`text-xl font-medium text-[var(--text)]`,children:`Message received`}),(0,d.jsxs)(`p`,{className:`mt-2 text-sm text-[var(--muted)]`,children:[`Thank you for reaching out. We will get back to you shortly, or you can email us at`,` `,(0,d.jsx)(`a`,{className:`text-primary underline`,href:`mailto:contact@lawglitch.com`,children:`contact@lawglitch.com`}),`.`]}),(0,d.jsx)(r,{variant:`outline`,className:`mt-6`,onClick:()=>o(!1),children:`Send another message`})]}):(0,d.jsx)(`div`,{className:`glass-panel owner-contact`,"data-owner-slot":`contact-form`,children:(0,d.jsxs)(`form`,{id:`contact-form`,onSubmit:c,children:[(0,d.jsx)(`div`,{dangerouslySetInnerHTML:{__html:u}}),n&&(0,d.jsx)(`p`,{className:`mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300`,children:n}),(0,d.jsx)(r,{variant:`brass`,type:`submit`,className:`w-full`,disabled:e,children:e?`Sending...`:`Send Message`})]})})}function v(){return(0,d.jsxs)(`main`,{id:`main`,children:[(0,d.jsxs)(`div`,{className:`site-container`,children:[(0,d.jsx)(a,{eyebrow:`Let’s connect`,title:(0,d.jsxs)(d.Fragment,{children:[`Talk to `,(0,d.jsx)(`em`,{className:`serif-highlight`,children:`LawGlitch.`})]}),description:`A product question, a repetitive workflow, or an idea worth exploring. We’d love to hear what you’re working on.`}),(0,d.jsxs)(`div`,{className:`contact-grid page-body`,children:[(0,d.jsx)(_,{}),(0,d.jsxs)(`aside`,{className:`contact-aside`,children:[(0,d.jsx)(`h2`,{children:`What happens next`}),[{title:`Tell us about the work.`,text:`The process, the tools, and the steps that take more time than they should.`},{title:`Find the right fit.`,text:`We’ll discuss whether an existing product or a custom integration fits the workflow.`},{title:`Define a clear next step.`,text:`A focused scope before any implementation begins.`}].map((e,t)=>(0,d.jsxs)(`div`,{className:`contact-step`,children:[(0,d.jsxs)(`span`,{className:`step-number`,children:[`0`,t+1]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`h3`,{children:e.title}),(0,d.jsx)(`p`,{children:e.text})]})]},e.title)),s.email&&(0,d.jsx)(`a`,{className:`text-link`,href:`mailto:${s.email}`,children:s.email}),(0,d.jsx)(`p`,{className:`legal-note`,children:`Please keep confidential client details out of a general enquiry.`})]})]})]}),(0,d.jsx)(`section`,{className:`section-band`,children:(0,d.jsxs)(`div`,{className:`site-container`,children:[(0,d.jsx)(o,{children:`Before we talk`}),(0,d.jsxs)(`h2`,{className:`section-heading`,children:[`A little `,(0,d.jsx)(`em`,{className:`serif-highlight`,children:`context.`})]}),(0,d.jsx)(i,{items:c})]})})]})}export{v as component};