# Noa Warm Pixel Studio

NOA — Premium Digital Agency Website

Design & Development Master Prompt

You are a Senior UI/UX Designer, Creative Developer, and Senior Next.js Engineer.

Your task is to design and develop a premium, modern, visually distinctive website for NOA, a digital agency specializing in web design and development.

The final result must feel like a premium international digital agency website, inspired by Apple’s design philosophy, combined with Warm Minimalism and carefully executed creative animations.

This is not a generic AI-generated landing page.

Prioritize design quality, clean architecture, performance, maintainability, accessibility, and excellent user experience.

⸻

1. TECHNOLOGY STACK

Use the following technologies:

* Next.js (App Router)
* React
* JavaScript
* Tailwind CSS
* GSAP
* GSAP ScrollTrigger
* Lucide React (only required icons)

Important:

* Do not use Three.js.
* Do not introduce unnecessary libraries.
* Do not install or import entire animation libraries or plugins when only a specific feature is needed.
* Use native browser capabilities whenever they are sufficient.
* Keep dependencies minimal.
* Use Next.js Image component for image optimization.
* Use Server Components by default.

Do not replace Next.js with Vite, CRA, or another framework.

2. DESIGN DIRECTION

The main design inspiration is Apple.com, combined with Warm Minimalism.

The design should feature:

* Soft, elegant linear gradients.
* Warm white and off-white backgrounds.
* Very subtle ice-blue and lavender tones.
* Natural-looking ambient lighting.
* Soft shadows and depth.
* Large, elegant typography.
* Generous whitespace.
* Carefully balanced layouts.
* Beautiful visual compositions.

Avoid:

* Generic AI website aesthetics.
* Excessive purple/blue gradients.
* Unnecessary glassmorphism.
* Excessively rounded cards.
* Repetitive layouts.
* Overused design patterns.
* Excessive decorative elements.

The result should feel carefully art-directed, not automatically generated.

3. COLOR SYSTEM

Create a centralized color system using CSS variables.

Suggested palette:

* Primary background: warm white (#FAFAF8)
* Secondary background: soft cream (#F3F0EA)
* Accent background: subtle ice blue (#EAF2F7)
* Lavender accent: (#EAE6F4)
* Primary text: near black (#202020)
* Secondary text: muted gray (#777777)
* Dark sections: deep charcoal (#25242B)

Use gradients with subtle transitions rather than strong color contrasts.

Gradients should enhance the composition without distracting from content.

4. TYPOGRAPHY & LANGUAGE

The website must support Persian and English.

Default language: Persian.

Requirements:

* Proper RTL layout for Persian.
* Proper LTR layout for English.
* Correct text alignment and spacing.
* Typography suitable for Persian characters.
* Avoid awkward line breaks.
* Use appropriate line heights.
* Design headings specifically for Persian text lengths.

Do not hardcode a font throughout individual components.

Create a centralized font configuration using CSS variables and a reusable font class so I can easily replace the font later.

For example:
–font-primary

All major typography should reference this variable.

Language switching must correctly update the page direction and layout.

5. WEBSITE STRUCTURE

Only develop the landing page.

Do not build separate pages at this stage.

The landing page should include:

A. Header

* Minimal and premium navigation.
* NOA logo.
* Navigation links with smooth scrolling.
* Language switcher.
* Contact CTA.
* Responsive mobile navigation.

The header should have subtle interactions and a refined appearance.

B. Hero Section

This is one of the most important sections.

Create a visually impressive hero inspired by Apple’s product landing pages.

Requirements:

* Large, confident Persian headline.
* Short supporting description.
* Primary and secondary CTA buttons.
* Beautiful background composition.
* Soft multi-layer linear gradients.
* Large visual element or image composition.
* Subtle GSAP entrance animations.

The hero should immediately communicate professionalism and creativity.

Avoid generic centered text with a random gradient background.

C. Introduction

Introduce NOA and its approach to digital experiences.

Use an elegant asymmetric layout with strong typography and sufficient whitespace.

D. Services

Present the agency’s services:

* UI/UX Design
* Web Design
* Frontend Development
* Backend Development
* E-commerce Development
* SEO & Performance Optimization
* Interactive Web Experiences

Use a visually interesting layout with subtle hover interactions.

E. Portfolio

This section is extremely important.

Create a large, visually rich portfolio slider accompanied by smaller project cards.

Requirements:

* Large featured project slider.
* Smooth transitions.
* Image-focused presentation.
* Project title and category.
* Small project cards below or alongside the main slider.
* Elegant navigation controls.
* Responsive behavior.

I will provide the actual project images later.

Use replaceable image placeholders and keep image references organized.

Do not invent fake client names, testimonials, or project statistics.

Demo projects must be clearly distinguishable from real client projects.

F. Growth & Business Impact

Create an interactive, elegant growth estimation section.

This section should visually demonstrate how a professionally designed website could contribute to business growth.

Include:

* Estimated website views.
* Estimated conversion rate.
* Estimated leads.
* Estimated revenue.

Create an interactive chart with adjustable values.

The chart should update smoothly when the user changes the inputs.

Use realistic example assumptions and clearly label all results as hypothetical estimates, not guaranteed outcomes.

The design should feel like an Apple product interface rather than a generic analytics dashboard.

G. Process

Show the collaboration process:

1. Discovery
2. Strategy
3. UI/UX Design
4. Development
5. Testing & Optimization
6. Launch

Use an elegant visual timeline or interactive layout.

H. Technology Stack

Show the technologies used by NOA:

* Next.js
* React
* JavaScript
* Tailwind CSS
* GSAP
* Node.js

Use minimal technology logos or icons.

This section should communicate technical credibility without becoming a developer dashboard.

I. Contact Section

Create a strong final CTA.

Primary communication channels:

* WhatsApp
* Instagram

Use configurable URLs and placeholders for my actual account links.

Make contact actions accessible throughout the page.

J. Footer

Minimal, elegant, complete, and responsive.

⸻

6. ANIMATION & INTERACTION

Use GSAP as the primary animation engine.

Animations should be noticeable, elegant, and smooth.

The goal is to make the website feel alive without overwhelming the visitor.

Use:

* ScrollTrigger for scroll-based animations.
* Smooth entrance animations.
* Text reveal animations.
* Subtle image movement.
* Carefully controlled parallax.
* Elegant slider transitions.
* Subtle hover interactions.
* Smooth section transitions.

Important performance requirements:

* Avoid excessive simultaneous animations.
* Avoid unnecessary continuous animations.
* Prefer transform and opacity over expensive layout animations.
* Avoid excessive blur and large filter effects.
* Animate only elements that need animation.
* Properly clean up GSAP timelines and ScrollTriggers.
* Respect prefers-reduced-motion.
* Avoid scroll hijacking.
* Do not sacrifice scrolling responsiveness for animation effects.

Use native scrolling with a smooth and natural experience.

Do not add a heavy smooth-scroll library unless there is a clear technical reason.

7. PERFORMANCE & IMAGE LOADING

Performance is a priority.

Requirements:

* Optimize all images.
* Use appropriate image dimensions.
* Use modern image formats where possible.
* Preload or prioritize the main hero image.
* Use fetchPriority appropriately.
* Lazy-load images below the fold.
* Avoid loading unnecessary images.
* Prevent layout shifts.
* Set image dimensions or aspect ratios.
* Avoid unnecessary JavaScript.
* Avoid unnecessary client-side rendering.

Important:

I want the main visual assets to load as early as reasonably possible, so users do not see empty image placeholders when scrolling.

However, do not force every image to load simultaneously.

Use a balanced loading strategy based on image priority and viewport position.

8. NEXT.JS ARCHITECTURE

Write the project using proper Next.js App Router architecture.

This is critical.

* Use Server Components by default.
* Use Client Components only when interactivity requires them.
* Do not mark the entire page with “use client”.
* Keep GSAP logic inside dedicated client components or hooks.
* Separate reusable UI components.
* Separate animation logic from presentation.
* Avoid unnecessary state.
* Avoid prop drilling when it is not needed.
* Use semantic HTML.
* Keep the component hierarchy clean.

Do not compromise SEO by unnecessarily rendering the entire website on the client.

9. CODE QUALITY & FORMATTING

This requirement is extremely important.

Write code as an experienced human developer would maintain it.

AI-generated code often becomes compressed, repetitive, and difficult to maintain. Avoid this completely.

Follow these rules:

* Use clean indentation.
* Keep consistent spacing between code blocks.
* Use meaningful variable and component names.
* Keep components focused and reasonably sized.
* Extract reusable components.
* Avoid giant JSX files.
* Avoid deeply nested conditional rendering.
* Avoid unnecessary abstractions.
* Avoid duplicated code.
* Keep imports organized.
* Import only the exact functions, components, and plugins that are actually used.
* Never import an entire library when only one function is required.
* Remove unused imports and variables.
* Keep configuration centralized.
* Write readable Tailwind class structures.
* Avoid extremely long and unreadable JSX lines.
* Use comments only when they add meaningful context.

Do not sacrifice readability to reduce the number of lines.

Maintain a clean and predictable folder structure.

10. SEO & ACCESSIBILITY

Implement proper SEO foundations:

* Page title and description.
* Open Graph metadata.
* Semantic headings.
* Correct heading hierarchy.
* Image alt attributes.
* Descriptive links.
* Sitemap and robots configuration.
* Proper canonical URL configuration.
* Accessible buttons and navigation.
* Keyboard accessibility.
* Correct language and direction attributes.

Keep SEO-friendly content server-rendered wherever possible.

11. RESPONSIVE DESIGN

The website must be fully responsive.

Test and optimize for:

* Large desktop screens.
* Standard desktop screens.
* Laptops.
* Tablets.
* Mobile phones.
* Small mobile screens.

Do not simply shrink the desktop layout.

Create appropriate mobile compositions.

Pay special attention to:

* Persian typography.
* Mobile navigation.
* Slider usability.
* Touch interactions.
* Image proportions.
* Spacing.
* Section heights.
* Animation performance.

Mobile must feel like a deliberately designed experience, not a compressed desktop version.

12. DEVELOPMENT WORKFLOW

Before implementation:

1. Analyze the design requirements.
2. Establish the project architecture.
3. Define the design tokens.
4. Identify reusable components.
5. Plan the animation strategy.
6. Organize image assets.

Then implement the landing page section by section.

After implementation:

* Review the entire page.
* Check responsive layouts.
* Check RTL and LTR behavior.
* Check animation cleanup.
* Check performance.
* Check SEO.
* Remove unused dependencies and imports.
* Fix visual inconsistencies.
* Verify that all interactive elements actually work.

Do not stop after creating a visually attractive first screen.

The entire landing page must have consistent visual quality.

FINAL EXPECTATION

Create a premium, elegant, highly polished digital agency landing page for NOA.

The website should combine Apple’s visual sophistication with the warmth of modern minimalism and the smoothness of high-quality GSAP animations.

The final result must be:

* Beautiful.
* Fast.
* Responsive.
* SEO-friendly.
* Maintainable.
* Well-structured.
* Technically sound.

Design quality and code quality are equally important.

Do not use shortcuts that make the code difficult to understand or extend.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://noa-warm-pixel-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/566d2df7-039b-409c-9a2e-331b749ba802).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
