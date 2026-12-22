# SRE Office

A static, single-page website with HTML, CSS, JavaScript and Pages CMS. No npm, framework, dependencies, or database.

## Preview locally on Mac

Open Terminal, change into the unzipped folder and run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. Press Ctrl+C to stop the server. Use a local server rather than opening index.html directly, otherwise browsers may block loading content.json.

## Deploy

1. Create a GitHub repository and add all files (including the hidden .pages.yml file). Use main as the branch.
2. In Cloudflare, create a Pages project using Git integration and select the repository.
3. Framework preset: None. Build command: exit 0. Build output directory: . (the repository root). Use main as the production branch.
4. Deploy. Add sre-office.com under Custom domains when ready.
5. In Pages CMS (https://pagescms.org/), connect the same GitHub repository and select main. The included .pages.yml defines the Website editor. Allow repository access only to the people who need to edit it.
6. Change any field in Website and save. Pages CMS commits to GitHub; Cloudflare redeploys automatically.

Docs: https://pagescms.org/docs/configuration/content/
https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Edit

- index.html: structure and no-JavaScript fallback
- style.css: layout, Times New Roman, table, links and mobile styles
- script.js: live clocks, and content.json rendering
- content.json: editable content
- .pages.yml: CMS fields
- assets/favicon.svg: placeholder favicon (replace with your brand mark)

Last updated is a manually editable CMS field; edit it when publishing content. The HTML fallback uses the original design copy; update it too if SEO/no-JavaScript accuracy is important. Clocks are local to London, Paris, New York and Beijing, and automatically handle daylight saving.

## Connect a newsletter

The signup interface is visible but inactive until there is a real provider.

Cheapest/easiest: create a hosted signup form in Brevo, Mailchimp or another provider and paste its public URL into newsletter_url. This replaces the inactive inline form with a working subscription link.

To retain the precise inline form design, configure your provider's supported plain HTML form POST action in newsletter_form_action, set newsletter_email_field to the provider's actual email input name, and add required non-secret hidden fields under newsletter_hidden_fields. If the provider requires a script, CAPTCHA, or additional consent fields, use its official embed instead, replacing the form section in index.html and adapting its styles. Test with your own email before launch. Do not put API keys or private secrets into any of these files; everything in a static website is public.

Newsletter text is copied from the provided design; verify consent and provider settings before publishing.
