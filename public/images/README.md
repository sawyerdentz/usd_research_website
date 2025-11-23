# Research Opportunity Images

Place images for individual research opportunities in this directory (`public/images/`).

## File Naming

Images should be named using the **opportunity ID** (not the title). The opportunity ID is automatically generated from the faculty name and department.

### Format
```
{opportunity-id}.jpg
{opportunity-id}.jpeg
{opportunity-id}.png
{opportunity-id}.webp
```

### Example File Names

Based on your current opportunities, the file names should be:

1. `nikhil-yadav-computer-science.jpg` - For "Nikhil Yadav - Computer Science"
2. `suzanne-walther-environmental-and-ocean-sciences.jpg` - For "Suzanne Walther - Environmental and Ocean Sciences"
3. `luis-ceballos-finance.jpg` - For "Luis Ceballos - Finance"
4. `satyan-devadoss-mathematics.jpg` - For "Satyan Devadoss - Mathematics"
5. `alireza-pakravan-mechanical-engineering.jpg` - For "Alireza Pakravan - Mechanical Engineering"
6. `raquel-martinez-physics-biophysics.jpg` - For "Raquel Martinez - Physics & Biophysics"
7. `maren-mossman-physics-and-biophysics.jpg` - For "Maren Mossman - Physics and Biophysics"
8. `ryan-mcgorty-physics-and-biophysics.jpg` - For "Ryan McGorty - Physics and Biophysics"
9. `juliana-maxim-art-art-history-architecture.jpg` - For "Juliana Maxim - Art, Art History + Architecture"

## How to Find Opportunity IDs

The opportunity ID is the `id` field in `src/data/opportunities.json`. 

To see all current opportunity IDs, run:
```bash
node -e "const fs = require('fs'); const data = JSON.parse(fs.readFileSync('src/data/opportunities.json', 'utf8')); data.opportunities.forEach((o, i) => console.log((i+1) + '. ' + o.id));"
```

Or simply open `src/data/opportunities.json` and look for the `"id"` field of each opportunity.

## Image Requirements

- **Format**: JPG (preferred), PNG, or WebP
- **Recommended size**: 800x500px or 16:10 aspect ratio
- **File size**: Optimize to < 200KB for fast loading
- **Content**: Research-related images, lab equipment, faculty photos, or relevant visuals

## Supported Formats

The component will try these formats in order:
1. `.jpg`
2. `.jpeg` 
3. `.png`
4. `.webp`

## Fallback Behavior

If an image is not found:
- The component will automatically show a placeholder image with USD colors
- The placeholder includes the opportunity title text
- No errors will be displayed to users

## Directory Structure

```
public/
└── images/
    ├── README.md (this file)
    ├── hero/ (for hero section background images)
    │   └── README.md
    ├── nikhil-yadav-computer-science.jpg
    ├── suzanne-walther-environmental-and-ocean-sciences.jpg
    ├── luisceballos-finance.jpg
    └── ... (other opportunity images)
```

## Adding Images

1. **Get the opportunity ID** from `src/data/opportunities.json`
2. **Name your image file** using the ID (e.g., `nikhil-yadav-computer-science.jpg`)
3. **Place the file** in `public/images/`
4. **Restart dev server** or rebuild - images will be automatically detected!

## Example

For the opportunity with ID `nikhil-yadav-computer-science`:
- File name: `nikhil-yadav-computer-science.jpg` (or `.png`, `.jpeg`, `.webp`)
- Location: `public/images/nikhil-yadav-computer-science.jpg`
- The component will automatically load it at `/images/nikhil-yadav-computer-science.jpg`

## Quick Reference - All Current Opportunity IDs

1. `nikhil-yadav-computer-science`
2. `suzanne-walther-environmental-and-ocean-sciences`
3. `luis-ceballos-finance`
4. `satyan-devadoss-mathematics`
5. `alireza-pakravan-mechanical-engineering`
6. `raquel-martinez-physics-biophysics`
7. `maren-mossman-physics-and-biophysics`
8. `ryan-mcgorty-physics-and-biophysics`
9. `juliana-maxim-art-art-history-architecture`

## Notes

- Images in `public/` are served at the root path (`/images/...`)
- No need to import images in code - just place them in the directory
- The component handles image loading errors gracefully
- All images are lazy-loaded for better performance

