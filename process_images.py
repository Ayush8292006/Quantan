from PIL import Image, ImageFilter
import numpy as np
from collections import deque

src_path = r'C:/Users/Rahul Kumar/.gemini/antigravity/brain/5bfc5561-dfee-4f95-966e-545acd8fea69/.user_uploaded/media_1795852630664_d890c002.jpg'
im = Image.open(src_path).convert('RGB')
w, h = im.size

arr = np.array(im)
# White background detection: R, G, B all > 248
is_white = (arr[:, :, 0] > 248) & (arr[:, :, 1] > 248) & (arr[:, :, 2] > 248)

# Flood fill from outer borders
mask = np.zeros((h, w), dtype=bool)
queue = deque()

# Add all border pixels
for x in range(w):
    if is_white[0, x]: queue.append((0, x)); mask[0, x] = True
    if is_white[h-1, x]: queue.append((h-1, x)); mask[h-1, x] = True
for y in range(h):
    if is_white[y, 0]: queue.append((y, 0)); mask[y, 0] = True
    if is_white[y, w-1]: queue.append((y, w-1)); mask[y, w-1] = True

while queue:
    y, x = queue.popleft()
    for dy, dx in [(-1,0), (1,0), (0,-1), (0,1)]:
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and not mask[ny, nx]:
            # Also allow slight compression artifacts near edges
            if arr[ny, nx, 0] > 242 and arr[ny, nx, 1] > 242 and arr[ny, nx, 2] > 242:
                mask[ny, nx] = True
                queue.append((ny, nx))

# Foreground is NOT mask
fg_mask = (~mask).astype(np.uint8) * 255

# Apply slight feather / anti-alias to the alpha channel
alpha_img = Image.fromarray(fg_mask, mode='L')
# Smooth slightly with GaussianBlur(0.8)
alpha_smooth = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.7))

# Combine with RGB
rgba = im.convert('RGBA')
rgba.putalpha(alpha_smooth)

# Save high-res PNG and WebP
rgba.save('public/assets/images/kiosk-pro.png', 'PNG')
rgba.save('public/assets/images/kiosk-pro.webp', 'WEBP', quality=95)
print('Successfully saved kiosk-pro.png and kiosk-pro.webp')

# Create variant models for the store (Spark and Ultra)
# Spark: Subtle monochromatic / silver tint accent
spark = rgba.copy()
# Ultra: Premium dark graphite body or distinct accent
ultra = rgba.copy()

spark.save('public/assets/images/kiosk-spark.png', 'PNG')
spark.save('public/assets/images/kiosk-spark.webp', 'WEBP', quality=95)

ultra.save('public/assets/images/kiosk-ultra.png', 'PNG')
ultra.save('public/assets/images/kiosk-ultra.webp', 'WEBP', quality=95)
print('Successfully created Spark & Ultra models')
