NOVATRIX TECHNOLOGIES — WEBSITE PACKAGE

This is the website folder for the integrated Novatrix deployment.

FILES
- index.html: main website with the custom Novatrix inquiry form
- styles.css: responsive website styling
- script.js: navigation and secure inquiry submission to the Supabase Edge Function
- config.js: public Supabase project URL and publishable key (safe for browser use)
- novatrix-logo.svg: logo and browser favicon
- success.html: standalone confirmation page (not required by the inquiry flow)
- demos/: four existing interactive demonstration pages

CUSTOMER INQUIRIES
The custom form sends inquiries to the Supabase Edge Function named submit-inquiry. The function saves each inquiry into public.inquiries and assigns it to the existing Novatrix owner account. The message is stored in the notes column and the status is set to New.

Do not put the Supabase service-role key in this website folder. It belongs only in the server-side Edge Function environment.

CONTACT
Email: davidngigi0749@gmail.com
WhatsApp: https://wa.me/254188169583

DEPLOYMENT
Follow ../README_DEPLOYMENT.txt from the root of the supplied package. Deploy the Edge Function before testing the form.

PORTFOLIO DEMONSTRATIONS
Four sample concepts are included: local business website, sales/expense tracker, educational resource pack, and workflow automation. They are demonstrations, not client projects.
