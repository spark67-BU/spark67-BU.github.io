# spark67-BU.github.io

## CS601 Fall 2026 02 Term Project submission

The goal of this project is to provide a first impression of me and my general personality, as well as my professional credentials.

## Code Layout

vite.config.js: configures page directories

contactForm.html: html page for the contact me form. Refers to the React components in src/components/common, src/components/contactForm

index.html: html page for the landing page. Refers to the React components in src/components/common, src/components/home

myExperience.html: html page for my professional credentials page. Refers to the React components in src/components/common,  src/components/experience

myHobbies.html: html page for my hobbies page. Refers to the React components in src/components/common,  src/components/hobbies

photoGallery.html: html page for my photos page. Refers to the React components in src/components/common, src/components/photoGallery

.github>workflows: yaml code for deploying my project as a github page. uses github actions

public>documents: contains my resume pdf

src>assets: contains all images used for the webpage

src>components: stores all React components

src>styles: stores all css stylesheets

src>components>contactform.jsx: jsx that calls all components required to render the contact form page

src>components>index.jsx: jsx that calls all components required to render the home page

src>components>myHobbies.jsx: jsx that calls all components required to render the myHobbies page

src>components>photoGallery.jsx: jsx that calls all components required to render the photoGalleryPage

src>components>professionalExperience.jsx: jsx that calls all components required to render the photoGalleryPage

src>components>common: contains footer and header components

src>components>contactForm: contains contactFormComponent.jsx, which contains the contact me form page

src>components>experience: contains myExperience.jsx, which has multiples of educationCard.jsx to display info about my education and work experience

src>components>hobbies: contains hobbies.jsx for my hobbies page, which has multiples of travelCard.jsx to display info about my trips to conventions. travelCard.jsx pulls from travelData.jsx

src>home: contains aboutMe.jsx that provides a short biography about me. hero,jsx is the hero section landing page

src>photoGallery: contains photoGalleryCarousel.jsx, which is the page for my photo gallery

## Resources
Photo Gallery: based on https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels and https://www.w3schools.com/howto/howto_js_tab_img_gallery.asp*/

MyHobbies: based on https://css-tricks.com/fixed-background-effect/

contactForm: based on my HW1 Submission, also based on React Forms Walkthrough in Module 6.https://onlinecampus.bu.edu/ultra/courses/_280002_1/document/_18645458_1?linkContentId=_18645458_1

Migrating my HTML/JS/CSS code to React + vite: https://dev.to/werliton/migrating-a-static-htmlcssjs-project-to-react-using-vite-a-step-by-step-guide-a7m and https://transform.tools/html-to-jsx

https://www.toptal.com/designers/htmlarrows/symbols/

https://www.freecodecamp.org/news/mailto-link-how-to-make-an-html-email-link-example-code/

Deployment of Vite/React page: https://github.com/skywarth/vite-github-pages-deployer

### Optimization Resources:

https://developer.chrome.com/docs/performance/insights/cache?utm_source=lighthouse&utm_medium=lr

https://www.geeksforgeeks.org/html/how-to-optimize-images-for-faster-loading-in-html/

https://pagespeed.web.dev/analysis/https-spark67-bu-github-io/ay644ethuft9wyizau4psk?form_factor=mobile

### AI Disclosure

Copilot (Fusion, Free tier) was used to ask questions about certain behaviors of my code (e.g. why does my nav bar thicken when modifying viewport width), general outline on how to convert my project to a React + Vite project, and how to do minor things (e.g. centering some elements). The only time Copilot was used to directly modify any files was to rename image filenames (e.g. 1-18.jpg) and to update the gallery imports to avoid trivial, repetitive tasks. The most significant use was to understand how to set up the necessary files to set up and deploy my project to github pages (which required more than the default github pages step-by-step documentation) with the necessary yaml files and etc. to set up Github Actions.


can I refer to multiple CSS stylesheets?

2 weeks
11/15/2026, 9:16 PM
css
Yes. Put multiple <link> elements inside <head>; the browser applies all of them. If rules conflict, the later stylesheet generally wins when specificity is equal.

For example, on otherPages/myHobbies.html:


The home page already links indexStyle.css. The other pages currently reference ../css/style.css, but that file isn’t in the css folder. Use the matching existing stylesheet instead, such as ../css/photoGalleryStyle.css for the gallery page.

2 weeks
11/15/2026, 9:16 PM • 13s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits

How can I align my text to be the center of each image

2 weeks
11/16/2026, 5:46 PM
I’ll check the hobbies page markup and styles to see how its text and images are currently structured.

Your images are CSS background images on each .gamingArticle container, so center the <article> inside that container with Flexbox. Add these properties to .gamingArticle in myHobbiesStyle.css:


The <article> elements are children of each image container in myHobbies.html, so this will center their headings and paragraphs over each background image.

2 weeks
11/16/2026, 5:47 PM • 11s
•
Copilot Fusion (gpt-6-luna) • 0.2 credit

How can I shift the NavigationLinks to be centered and right next to the fish spinning image?

2 weeks
11/16/2026, 11:23 PM
In indexStyle.css, make the existing nav a flex container. The fish image and the #NavigationLinks div are already siblings, so this centers them together as a group:


#NavigationLinks already uses display: flex in commonStyle.css, so its links will stay in a row next to the fish. Adjust gap to change the space between the image and links.

2 weeks
11/16/2026, 11:23 PM • 14s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits

why does my nav bar get thiccker when increasing the viewport width?

2 weeks
11/17/2026, 4:26 PM
The likely cause is the spinning-fish image: in commonStyle.css, #fishspin { width: 15%; } makes its width grow with the viewport. Because the image keeps its aspect ratio, its height grows too—and the nav row grows to fit it.

Give the image a fixed height (and width: auto) to keep the bar steady, for example:


The links also add vertical padding and borders, setting a minimum nav height. On screens below 600px, the links stack vertically, which can make the nav taller as the viewport gets narrower.

2 weeks
11/17/2026, 4:26 PM • 14s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits
How can I align the navigation a links to the right ?

2 weeks
11/17/2026, 4:45 PM
In commonStyle.css, keep the fish image on the left and push the navigation links to the right by adding margin-left: auto to the first link:


The links and image are flex items in the same row, so that auto margin takes up the space between the image and the links.

why doesnt the cursor change on hover?

2 weeks
11/17/2026, 5:46 PM
Your nav links have href attributes, and there’s no CSS overriding their cursor in commonStyle.css, so the browser should show its link cursor when you hover directly over the link text in index.html.

The clickable area is currently just the text; the gaps between links aren’t part of the links. To make the pointer explicit and enlarge each link’s hit area, add:


If the cursor still doesn’t change while hovering the text, check whether another element is covering the links.

2 weeks
11/17/2026, 5:46 PM • 14s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits

specifically why isnt the cursor changing using the #worldofwarcraft:hover rule?

2 weeks
11/17/2026, 5:47 PM
The selector appears to match: myHobbies.html has id="worldofwarcraft", and the CSS image path in myHobbiesStyle.css points to an existing file.

The likely issue is the fallback: auto means the browser’s normal cursor for that div—an arrow. If the browser can’t use the custom WebP as a cursor, it falls back to that arrow. Try:


If you see a hand but not the gauntlet, the browser isn’t accepting the image as a cursor; try a small PNG or .cur file instead.

When I deploy my page to github pages, it seems the style sheet for commonStyle and indexStyle is not loaded properly

2 weeks
11/17/2026, 6:54 PM
https://spark67-bu.github.io/
I checked the live site: both commonStyle.css and indexStyle.css are being served, and the links in index.html resolve correctly for this username.github.io site. So the stylesheet paths don’t appear to be the problem.

If the live page still looks different from your local page, try a hard refresh (Ctrl+F5). In DevTools → Network, reload and check that both CSS requests return 200; in Console, look for loading errors. If they return 200, the CSS loaded, and the difference is more likely due to the styles or page markup than deployment paths.I can’t edit files in this read-only session, but in index.html, change the stylesheet links to root-relative URLs:


For your spark67-BU.github.io site, / is the site root.I can’t edit files in this read-only session. In index.html, use root-relative stylesheet paths:


2 weeks
11/17/2026, 9:03 PM • 129m 18s
•
Copilot Fusion (gpt-6-luna) • 0.4 credits

For the hero background image, how do I stop my background image from growing and shrinking

2 weeks
11/17/2026, 9:04 PM
indexStyle.css
In indexStyle.css, background-size: 100% scales the image to the hero’s width, so it changes size with the viewport.

Remove that declaration (or set background-size: auto) to display the image at its natural size:


The image may not fill the hero at every viewport size; keeping it fixed-size and always filling the hero aren’t both possible.

2 weeks
11/17/2026, 9:04 PM • 12s
•
Copilot Fusion (gpt-6-luna) • 0.5 credits

Now the image is way too zoomed in

2 weeks
11/17/2026, 9:04 PM
Without background-size, the browser uses the photo’s full natural dimensions, which are likely much larger than the hero. Set a smaller fixed width instead:

Adjust 1200px until it looks right. The image will stay that size; on narrower screens, more of it may be cropped.

Why doesnt my webp images work as a cursor?

2 weeks
11/17/2026, 9:31 PM
WebP itself may not be the issue. In myHobbiesStyle.css, the #planetside2:hover cursor declaration is missing a comma before the fallback, so the browser rejects it. Change it to:


The #worldofwarcraft:hover rule has the comma, but its cursor image is hosted externally. If that one still fails, try serving the image from your own img folder and make sure the hotspot coordinates fall within the image dimensions.

2 weeks
11/17/2026, 9:31 PM • 31s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits
I am now referring to my worldofwarcraft reference to local file, but it is no longer showing

2 weeks
11/17/2026, 9:33 PM
https://developer.mozilla.org/en-US/docs/Web/CSS/cursor
Pointer_gauntlet_on.webp
I checked the current rule in myHobbiesStyle.css: the relative path is correct, the file exists, and the CSS syntax is valid. If the browser can’t use the image as a cursor, the auto fallback displays the normal arrow instead. WebP support for custom cursors can vary by browser.

For the most reliable test, try a small PNG version and use pointer as the fallback:


If you still see only the arrow, check DevTools → Network to see whether the image request succeeds.

2 weeks
11/17/2026, 9:34 PM • 35s
•
Copilot Fusion (gpt-6-luna) • 0.3 credits

in portfolioProject > assets > photoGalleryFolder, can you rename the images numerically (e.g. 1.jpg, 2.jpg, etc.)

1 day
11/29/2026, 5:56 PM
I’ll inspect the gallery folder and its references first, then rename the images in a stable numeric order and update any paths that depend on the old names.

The folder is actually at the repository’s img\photoGalleryFolder (18 images), not under portfolioProject\assets. I found references in both the current portfolio gallery and a legacy gallery page, plus a CSS background reference; I’ll preserve each image’s format and keep the gallery’s displayed order unchanged.

The renames are complete. Because these files live in Vite’s source assets (rather than its public folder), I’m wiring the gallery through module imports so the renamed files resolve correctly in both development and production builds.

Edited
 photoGalleryCarousel.jsx+31-15
Renamed all 18 images in photoGalleryFolder to 1.jpg–16.jpg and 17.png–18.png, preserving their formats.

Updated the gallery imports in photoGalleryCarousel.jsx and the background image path in indexStyle.css. The production build succeeds.


+32
-16
1 day
11/29/2026, 5:57 PM • 1m 8s
•
Copilot Fusion (gpt-6-luna) • 1 credit

How can I properly refer to expandPhoto method for onclick events?

1 day
11/29/2026, 6:03 PM
photoGalleryCarousel.jsx
In React JSX, onClick must receive a function—not a string or the result of calling the function during render. Since expandPhoto expects the clicked image element, pass event.currentTarget when the click happens:


Use this form for each image in photoGalleryCarousel.jsx. onClick={expandPhoto(this)} calls it immediately, while onClick="expandPhoto(this)" passes a string; neither is correct for React.

1 day
11/29/2026, 6:03 PM • 10s
•
Copilot Fusion (gpt-6-luna) • 0.4 credits

Why isnt my webpage referring to myExperience page?

1 day
11/29/2026, 6:22 PM
Your navigation link points to a different location. In header.jsx, the Work Experience link is ../otherPages/myExperience.html, which leads to the legacy page outside portfolioProject.

The new page is portfolioProject/myExperience.html, and it’s configured as a Vite entry. Point the link there instead:


The page loads professionalExperience.jsx, which renders the experience component.


I’ll check the project’s Vite configuration and deployment setup first. A 404 can come from the deployed site URL/path, the build output, or links that don’t account for the repository’s base path.

index.html
I checked the live URLs: the site root returns 404, while the /portfolioProject/ path serves an HTML page that points to ./src/index.jsx—the source entry, not Vite’s built output.

Your Vite config sets base to /portfolioProject/, and the built dist/index.html expects assets under /portfolioProject/assets/. So the built dist contents need to be published at that URL path; currently, Pages appears to be serving the source folder instead.

Also, the deploy script runs gh-pages, but that package isn’t listed in the project’s dependencies. If you’re using that script, it needs to be installed; note that deploying dist to the root of this user-site would instead require base: "/" and the site URL at the root.Understood.

1 day
11/29/2026, 9:10 PM • 9m 32s
•
Copilot Fusion (gpt-6-luna) • 1 credit
how do I configure it so the default path of "/" loads index.html?

1 day
11/29/2026, 9:10 PM
For your spark67-BU.github.io user site, deploy the contents of portfolioProject/dist to the root of the published site. Then / will serve the built dist/index.html.

In vite.config.js, change:

base: "/portfolioProject/",
to:

base: "/",
Then build and deploy from portfolioProject:
npm install --save-dev gh-pages
npm run deploy

Your package.json already has deploy: "gh-pages -d dist", so that publishes the built files to the gh-pages branch root. In GitHub, set Settings → Pages → Deploy from a branch → gh-pages → /(root). After deployment, the site root / should load index.html; the other Vite HTML entries will be at paths like /myExperience.html.

1 day
11/29/2026, 9:10 PM • 10s
•
Copilot Fusion (gpt-6-luna) • 0.1 credits

what if I dont want refer to gh-pages branch? the current working branch is migration-to-react-vite

You can keep migration-to-react-vite as your source branch and deploy with GitHub Actions—no gh-pages branch is needed.

In vite.config.js, set base: "/" so assets resolve from the root of your spark67-BU.github.io site.
In GitHub, go to Settings → Pages → Build and deployment and choose GitHub Actions.
Add .github/workflows/deploy.yml to build on pushes to migration-to-react-vite and publish portfolioProject/dist.
For example:
name: Deploy portfolio

on:
  push:
    branches: [migration-to-react-vite]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: portfolioProject/package-lock.json
      - run: npm ci
        working-directory: portfolioProject
      - run: npm run build
        working-directory: portfolioProject
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: portfolioProject/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4

This publishes the built index.html at /. Your package.json gh-pages deploy script won’t be used with this setup.

1 day
11/29/2026, 9:26 PM • 13s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits


GitHub’s built-in pages-build-deployment workflow doesn’t run npm run build; it publishes static files already present in the selected branch’s root or docs folder. Since your Vite project is nested under portfolioProject, use the repository-root docs folder for the built site:

In vite.config.js, keep base: '/' and add outDir to the build options:
build: {
  outDir: '../docs',
  emptyOutDir: true, // Use only if docs contains generated site files
  rollupOptions: {
    // keep your existing inputs
  },
},

From portfolioProject, run npm run build. This generates docs/index.html and the other built pages at the repository root.

Commit and push the generated docs folder to migration-to-react-vite.

In GitHub, choose Settings → Pages → Deploy from a branch, select migration-to-react-vite and /docs.

GitHub will then run its built-in deployment workflow and serve docs/index.html at /. You’ll need to rebuild and commit docs after changes; for automatic Vite builds on each push, use a custom Actions workflow instead. The deploy script in package.json uses gh-pages and isn’t needed for this setup.

1 day
11/29/2026, 9:32 PM • 22s
•
Copilot Fusion (gpt-6-luna) • 0.3 credits
for the deploy.yml file, what is ${{ steps.deployment.outputs.page_url }} supposed to be?

1 day
11/29/2026, 9:39 PM
${{ steps.deployment.outputs.page_url }} is a GitHub Actions expression that reads the URL returned by the deploy step. In your workflow, it matches this step:
- id: deployment
  uses: actions/deploy-pages@v4

It’s used in environment.url so GitHub can display a link to the deployed site. Leave it as-is; it isn’t a value you need to fill in manually. If you change the step’s id, update steps.deployment to match.${{ steps.deployment.outputs.page_url }} is a GitHub Actions expression that reads the URL returned by the deploy step. It matches:
- id: deployment
  uses: actions/deploy-pages@v4

It lets GitHub show the deployed site URL in the workflow’s environment details. Leave it as-is; you don’t need to enter a URL manually. If you change the step’s id, update steps.deployment to match.

1 day
11/29/2026, 10:12 PM • 33m 8s
•
Copilot Fusion (gpt-6-luna) • 0.1 credits

is the cache-dependency-path correct?

1 day
11/29/2026, 10:12 PM
No. Your lockfile is at the repository root, so set the cache path to package-lock.json (or omit it; that’s the default):
cache-dependency-path: package-lock.json

There are two related path issues in deploy.yml: GitHub only recognizes workflows in .github/workflows/ (plural), and your project files are at the repository root, not in a spark67-BU.github.io subfolder. Move the workflow to .github/workflows/deploy.yml, remove the working-directory: spark67-BU.github.io settings, and upload dist rather than spark67-BU.github.io/dist.

1 day
11/29/2026, 10:13 PM • 17s
•
Copilot Fusion (gpt-6-luna) • 0.9 credits
I want to set h1 to a max width of 800px, but for some reason it always results in the h1 element shifted to the left. Why is that?

1 day
11/29/2026, 10:46 PM
max-width limits the heading’s width; it doesn’t center the element. In commonStyle.css, the h1 rule sets margin: 0.5rem 10%, which keeps a fixed left offset. text-align: center centers the text inside the heading, not the heading itself. The gallery stylesheet also overrides the margin with 20%.

Center the box with automatic horizontal margins:


Remove or override the page-specific h1 margins too, or those rules may take precedence.

1 day
11/29/2026, 10:46 PM • 27s
•
Copilot Fusion (gpt-6-luna) • 0.9 credits


Without providing code- I am having an issue where when I run my website locally, the expandPhoto is able to properly set the expandedImage.src to the fullImage counterpart. However, when I deploy it to github pages, it only refers to the compressedImage version. I believe this is an issue where the fullImage folder is not imported at all when set up in github pages. Am I on the right track?

6:10 PM



You’re partly on the right track: the full-size files may not be included in the deployed build, but the likely cause is how expandPhoto finds them—not a GitHub Pages rule excluding the folder.

In photoGalleryCarousel.jsx:39, the code replaces "compressedImages" in the clicked image’s src. That can work locally, where Vite’s development URLs retain the source folder path. In a production build, Vite rewrites imported images to generated asset URLs, which typically no longer contain "compressedImages". So the replacement leaves the URL pointing at the compressed image. The full-size images are imported in that file, but those imported variables aren’t used; the production build may omit them as a result.

The fix is to select the corresponding full-size image from its import directly, rather than deriving its URL from the compressed image’s URL. Also, base: '/' in vite.config.js:7 is appropriate for a spark67-BU.github.io user site, so it’s unlikely to be the issue here.

6:10 PM
•
Copilot Fusion (gpt-6-luna) • 0.2 credits
•
10


why doesnt my name/emailValidation functions work? one of the errors im getting is Uncaught TypeError: Cannot set properties of null (setting 'innerHTML')

10:54 PM





The error is because the validation code tries to write to an element that is null.

In contactFormComponent.jsx:10-12, the component calls document.getElementById at the top level, as soon as the module is imported. But React hasn’t rendered the form yet—the render happens later in contactform.jsx:9-12—so those lookups return null. When a validation function then assigns to .innerHTML, it throws the error you’re seeing. The email message lookup is also affected.

There are additional name-field mismatches: the JSX renders one input and one message element with the ID errorMessageName (contactFormComponent.jsx:70-77), but the validation function looks for erorMessageFirstName (contactFormComponent.jsx:31). Those IDs don’t match, and there is no separate last-name field/message in the rendered form.

Even after fixing the null lookups and IDs, the name rule accepts only letters, so the placeholder’s "FirstName LastName" format—with a space—will fail. The email rule is also quite restrictive and may reject otherwise valid addresses.

In short: this is primarily a timing and element-ID mismatch, not a GitHub Pages issue. In React, validation messages are generally best rendered from component state rather than written into the DOM with innerHTML.

10:54 PM
•
Copilot Fusion (gpt-6-luna) • 0.3 credits
•
11s

I am having an issue with the "myfullresume" button for the myExperience page, where locally it refers to the pdf successfully, but when clicking the button on https://spark67-bu.github.io/myExperience.html, I get a 404

11:14 PM







I confirmed the deployed page links to a PDF URL that returns 404. The likely cause is that the PDF isn’t being included in Vite’s production output.

The resume link in myExperience.jsx:61 points to ../documents/SeanParkResume.pdf. On the deployed page, that resolves to /documents/SeanParkResume.pdf. Although the PDF exists in your project’s documents folders, Vite doesn’t automatically copy arbitrary project-root files into the built site. Locally, the dev server can serve the file directly, which explains why it works there.

To make it available after deployment, put the PDF in Vite’s public/documents directory so it gets copied into the build, or import it into the app so Vite includes it as an asset. The existing relative link is not enough to ensure the PDF is deployed.

11:15 PM
•
Copilot Fusion (gpt-6-luna) • 0.2 credits
•
13s

without outputting any code- I am attempting to type into my input box, but its not allowing any value to be inputted. whats going on?

4:35 PM
The inputs are controlled by React, but the component stores their values under different names than the ones it updates. For example, the name field displays nameData, while typing updates nameField. Since the displayed value never changes, React keeps showing the empty string—so it looks like typing is blocked. The same mismatch affects the email and reason fields in contactFormComponent.jsx.

Separately, the Submit button is configured not to submit the form, so submission won’t run either. I haven’t changed anything.

4:35 PM
8s
•
Copilot Fusion (gpt-6-luna) • 0.2 credits
how would someone toggle the hidden attribute using react?

5:15 PM









Use a React state value to represent whether the element is hidden, then bind that value to the element’s hidden attribute. When an event occurs—such as a successful form submission—update the state; React rerenders and updates the attribute.

For your message element, start with it hidden, then change the state to show it when you want the message displayed. The hidden attribute is active when its value is true.