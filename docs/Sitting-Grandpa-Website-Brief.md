# Sitting Grandpa: Home Page Brief

## Your role
Act as three people at once:
- **UX/UI expert:** make a parent feel safe within seconds; keep the layout simple, warm and scannable.
- **Senior web developer:** write clean, accessible, fast, mobile-first code.
- **Business founder:** every choice should earn trust and drive the one key action.

## Goal
Help parents find a caring sitter they trust with their kids. The page must make a parent feel safe within seconds and make it effortless to call, text, or save Grandpa Smiley's contact.

**Primary action: Save Contact.** Secondary: Call, Text. Tertiary: Share.

## Audience
Parents of babies and young children looking for a trustworthy, energetic, experienced babysitter.

## Business details
| Field | Value |
|---|---|
| Business | Sitting Grandpa |
| Name shown | Grandpa Smiley (contact file saves as "JC Smiley") |
| Tagline | "We treat your kids like Family" |
| Phone | 901-111-2222 |
| Email | jcsmiley123@gmail.com |
| Current card (reference) | https://snap-to-share-card.lovable.app/ |

## Tone of voice
Warm, grandfatherly, playful, reassuring. Short, friendly sentences. Light humour (dad jokes). Never corporate or salesy. **Trust first, fun second.**

## Concept
A collectible "Grandpa card", like a friendly trading card: cozy, a little retro, hand-made feeling. Phone-first, single centred column, max 560px.

## Copy to reuse (verbatim)
- **Header line:** "A little love. A lot of grandpa."
- **Catchphrase (handwritten):** "Little hands. Big adventures. Grandpa's got you."
- **Stamp:** "GRANDPA APPROVED · 100% heart"
- **Collection label:** "THE GRANDPA COLLECTION · No. 001"
- **House Rules:** Be kind · Snack happy · Stay curious · Laugh often
- **Trust badges (all verified):** Background checked · CPR certified · References available
- **Section titles:** "A word from the parents", "Dad joke of the day", "Keep Grandpa close"
- **Footer:** "Good care never goes out of style." and "ONE OF A KIND. JUST LIKE YOUR LITTLE ONE."
- **Save confirmation:** "Contact downloaded — a little more family in your phone."
- **Testimonial (word for word, credited to "A parent"):**
  > Grandpa Smiley is the 'Real OG'. No matter how active my son was, Grandpa Smiley was right there with him. Cycling, running, sports, and play on the playground. All day, nothing but net.

### Dad jokes (rotate)
1. Why did the cookie go to the doctor? Because it felt crummy!
2. What do you call a bear with no teeth? A gummy bear!
3. Why can't a bicycle stand up by itself? It's two-tired!
4. What do you call cheese that isn't yours? Nacho cheese!
5. How does the ocean say hello? It waves!

## Visual style

### Colours
| Use | Colour |
|---|---|
| Page background | Cream `#FFF8EC` |
| Text, outlines, dark button | Navy `#1F3A5F` |
| Main buttons, portrait ring, top strip, card shadow | Sunshine yellow `#F4B942` |
| Hearts, stamp, stars, small accents | Coral `#F0745F` |
| Trust badges | Light sage `#A9CDB4` |
| Card surface, contact code box | White `#FFFFFF` |

### Fonts (Google Fonts)
- **Headings:** Fredoka (rounded, friendly), about 38px for the name
- **Body:** Nunito Sans, bold weights for labels
- **Handwritten accents:** Caveat (catchphrase and stamp detail)

### Shapes and details
- **Card:** white, 2px navy outline, 24px corners, solid yellow offset shadow (6px right, 7px down) for a sticker look
- **Top strip:** yellow, across the card, holds the collection label
- **Portrait:** circular, about 156px, thick yellow ring plus a thin outer ring
- **Stamp:** round coral, tilted about 12°, beside the portrait
- **Dividers:** dashed
- **Trust badges:** sage tiles with icon, label, and a small "Verified" tick
- **Joke box:** soft cream with a yellow left edge
- **Buttons (8px corners):** yellow "Call", white outlined "Text", navy "Save Contact" (the largest)
- **Contact code:** white rounded box, soft shadow, 150px wide
- **Icons:** simple line icons, Lucide set (heart, phone, mail, message, download, share, star, shield, smile, cookie, book)

## Layout (top to bottom)
1. Share button
2. Collection strip
3. Portrait and stamp
4. Name
5. Business
6. Tagline
7. Catchphrase
8. House rules
9. Trust badges
10. Testimonial
11. Dad joke
12. Contact buttons
13. Phone and email
14. Contact code
15. Footer

## Motion
- **Confetti** in yellow, coral and sage when the contact is saved
- **Dad joke** changes every 15 seconds, with a "next" button
- **Side illustrations (wide screens only):** five diverse grandfathers on the right, gently swaying; five babies and children on the left, gently bouncing. Hidden on phones.
- **All motion off** for visitors who prefer reduced motion

## Features to keep
- Tappable phone (`tel:`) and email (`mailto:`)
- Call and Text buttons (`tel:` / `sms:`)
- Save Contact download (.vcf, saves as "JC Smiley")
- Scannable contact code (QR)
- Share button (Web Share API, with fallback)
- Share preview image (Open Graph / Twitter) matching the card

## Build requirements
- Mobile-first, single column up to 560px, centred
- Semantic HTML, WCAG AA contrast, visible focus states, alt text, tap targets at least 44px
- `prefers-reduced-motion` respected everywhere
- Fast: lightweight assets, fonts loaded with `display=swap`
- Hand-made, sticker-like feel without hurting legibility; trust signals visible without scrolling far

## Output expected
Return a complete, working home page (HTML/CSS/JS or the framework I name) that follows the layout order above. Use the copy verbatim. If anything is unclear or conflicts, ask me before guessing.
