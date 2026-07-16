from pathlib import Path
from PIL import Image

source = Path("public/images/Coastonia_Logo.png")
output = Path("public/images/Coastonia_Logo_Header.png")

image = Image.open(source).convert("RGBA")

# Crop using genuine transparency.
alpha = image.getchannel("A")
bbox = alpha.getbbox()

if bbox is None:
    raise RuntimeError("No visible content found in logo.")

cropped = image.crop(bbox)

# Add only a small amount of transparent padding.
padding_x = 16
padding_y = 8

result = Image.new(
    "RGBA",
    (
        cropped.width + padding_x * 2,
        cropped.height + padding_y * 2,
    ),
    (0, 0, 0, 0),
)

result.paste(cropped, (padding_x, padding_y), cropped)
result.save(output)

print(f"Saved: {output}")
print(f"Size: {result.width}x{result.height}")
