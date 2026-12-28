# slim-logo-ka-design

**Slim & Look Better** ke logo designs: Slim (navy) aur Look Better (gold) ko mila kar ek logo.

## final-1b/ (final logo)

Final logo **1B, Figure with Face** hai.

- `overview.png`: saare versions ek nazar mein
- `pdf/` aur `svg/`: printing aur sign board (size barhane se quality kharab nahi hoti)
- `png-transparent/`: Canva, website, posts (background nahi hai)
- `jpg/`: WhatsApp aur aam sharing
- `social/`: profile pictures aur website icon
- `sign-preview/`: sign board previews
- `cover/`: Facebook cover photos. `cover-photo-navy.jpg` aur `cover-photo-cream.jpg` photos ke saath (photos Canva AI se bani hain), baqi 3 simple hain

Layouts: `stacked` (poora logo), `horizontal` (lamba), `icon` (sirf nishan).

Colours: navy `#1B4164`, gold `#A47F38`, dark background par gold `#D8AE5E`. Font: Marcellus (naam), Jost (tagline).

## logos/ (pehle ke options)

Har style PNG (dekhne aur share karne ke liye) aur SVG (printing aur sign board ke liye) mein hai.

- `all-styles.png`: pehle 6 styles (1 se 6)
- `lotus-look-styles.png`: lotus figure (style 1) ke 4 naye versions, "Look" concept ke saath (1A se 1D)
- `sign-*.png`: sign board previews


## source/

Logos banane wala code. Dobara banane ke liye (Node.js aur Playwright chahiye):

```
cd source
npm install
npm run fonts
npm run build        # pehle ke options
npm run build:final  # final 1B
node build-cover.js  # cover photos
node build-photo-cover.js photos ../final-1b/cover  # photo covers
```
