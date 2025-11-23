# Hero Background Images

Place USD campus or research-related background images here to use as backgrounds in the Hero section.

## Getting USD Images

### Option 1: Download from USD Sources
1. **USD Flickr**: https://www.flickr.com/photos/usandiego/albums/
   - Browse albums for campus, research, or academic images
   - Download high-resolution versions
   - Ensure proper attribution if required

2. **USD Website**: 
   - Visit https://www.sandiego.edu/academics/research/
   - Right-click on images and "Save Image As"
   - Check image licensing/usage rights

3. **USD Marketing/Communications**:
   - Contact USD for official high-resolution images
   - May require permission for web use

### Option 2: Use USD CDN URLs
If USD hosts images on their CDN, you can reference them directly in `src/components/Hero.tsx` by updating the `backgroundImageOptions` array.

## Image Requirements

- **Format**: JPG (preferred) or PNG
- **Recommended size**: 1920x1080px or larger (for high-DPI displays)
- **Aspect ratio**: 16:9 or wider works best
- **File size**: Optimize to < 500KB for web performance
- **Content**: Campus buildings, research labs, students, or academic settings

## File Names

Place images in this directory with these names (in order of priority):
1. `usd-campus-1.jpg` - Primary campus image
2. `usd-research-1.jpg` - Research-focused image
3. `usd-campus-2.jpg` - Alternative campus image

## How It Works

The Hero component automatically:
1. Tries to load images in order from the `backgroundImageOptions` array
2. Uses the first image that loads successfully
3. Falls back to a beautiful gradient if no images are available
4. Applies a blue overlay (85% opacity) to maintain text readability

## Adding Images

1. Download or obtain USD images
2. Optimize images (compress if needed)
3. Rename to match the file names above
4. Place in this directory: `public/images/hero/`
5. Restart the dev server or rebuild

## Example

```bash
# After downloading images:
public/images/hero/
  ├── usd-campus-1.jpg    (1920x1080, ~400KB)
  ├── usd-research-1.jpg   (1920x1080, ~450KB)
  └── usd-campus-2.jpg     (1920x1080, ~380KB)
```

The component will automatically detect and use these images!

