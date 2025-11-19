# SEO Images Guide for Terminal Portfolio

## Required Images

You need to create 2 images for optimal SEO and social media sharing:

### 1. Open Graph Image (`/public/og-image.png`)
**Dimensions:** 1200 x 630 pixels
**Purpose:** Displayed when your portfolio is shared on Facebook, LinkedIn, Slack, Discord, etc.

**Recommended Content:**
- Screenshot of your terminal portfolio showing the YAHIA ASCII art banner
- Include some terminal commands visible (like `help`, `projects`, `skills`)
- Add text overlay: "Yahia Al-Hejoj | Full Stack Developer"
- Subtitle: "Interactive Terminal Portfolio"
- Make sure it looks good as a preview card

**Design Tips:**
- Use dark background (#1e1e1e) to match your terminal
- Show the green prompt (➜) and cyan text
- Include your contact info or GitHub link
- Make text large enough to read in small previews

### 2. Twitter Card Image (`/public/twitter-image.png`)
**Dimensions:** 1200 x 630 pixels (same as OG image)
**Purpose:** Displayed when shared on Twitter/X

**You can use the same image as og-image.png or create a Twitter-specific version**

---

## How to Create These Images

### Option 1: Screenshot Your Terminal (Easiest)
1. Open your portfolio at http://localhost:3000
2. Make sure the terminal shows:
   - The YAHIA ASCII art banner
   - A few commands typed (like `help`, `skills`)
   - The live time in the prompt
3. Take a full-screen screenshot
4. Crop to 1200x630 pixels
5. Add text overlay using any image editor:
   - "Yahia Al-Hejoj"
   - "Full Stack Developer"
   - "Interactive Terminal Portfolio"

### Option 2: Use Figma/Canva (Professional)
1. Create a 1200x630 canvas
2. Use dark background (#1e1e1e)
3. Add terminal-style elements:
   - Green text for prompts
   - Cyan text for commands
   - Your ASCII art banner
4. Add professional text overlay
5. Export as PNG

### Option 3: Use AI Image Generation
You can ask me to generate these images for you using the generate_image tool!

---

## Where to Place the Images

After creating the images:
1. Save them in the `/public` folder of your Next.js project:
   - `/public/og-image.png`
   - `/public/twitter-image.png`

2. Next.js will automatically serve them from the root URL:
   - `https://techdevprime.com/og-image.png`
   - `https://techdevprime.com/twitter-image.png`

---

## Additional SEO Recommendations

### 1. Add a `robots.txt` file
Create `/public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://techdevprime.com/sitemap.xml
```

### 2. Add a `sitemap.xml` file
Create `/public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://techdevprime.com</loc>
    <lastmod>2025-01-18</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

### 3. Add Structured Data (JSON-LD)
I can help you add this to your layout.tsx for even better SEO!

### 4. Google Search Console
After deployment:
1. Go to https://search.google.com/search-console
2. Add your property (techdevprime.com)
3. Verify ownership
4. Submit your sitemap

### 5. Update Twitter Handle
In the metadata, update `creator: "@YahiaAlhejoj"` with your actual Twitter/X handle if you have one.

---

## Testing Your SEO

After adding the images, test how they look:

1. **Facebook/LinkedIn Preview:**
   - https://developers.facebook.com/tools/debug/

2. **Twitter Preview:**
   - https://cards-dev.twitter.com/validator

3. **General Meta Tags:**
   - https://metatags.io/

---

## Current SEO Features Added

✅ Comprehensive title with keywords
✅ Detailed description (160 characters optimal)
✅ 40+ relevant keywords for search engines
✅ Open Graph tags for social media
✅ Twitter Card metadata
✅ Author and creator information
✅ Robot directives for search engines
✅ Category and classification
✅ Structured for Google rich snippets

**Next Steps:**
1. Create the two images (og-image.png and twitter-image.png)
2. Place them in the /public folder
3. Deploy your site
4. Test the previews using the tools above
5. Submit to Google Search Console
