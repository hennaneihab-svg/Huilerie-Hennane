import os
from PIL import Image

def get_size_kb(path):
    return os.path.getsize(path) / 1024

def convert_to_webp(src_path, dest_path, quality=80):
    img = Image.open(src_path)
    img.save(dest_path, "WEBP", quality=quality)
    print(f"Converted {os.path.basename(src_path)} ({get_size_kb(src_path):.1f} KB) -> {os.path.basename(dest_path)} ({get_size_kb(dest_path):.1f} KB)")

# Paths
brain_dir = r"C:\Users\Hamada Salim G-Trd\.gemini\antigravity\brain\f0f4a949-9aff-4f17-8205-9338b0cc65df"
assets_dir = r"C:\Users\Hamada Salim G-Trd\.gemini\antigravity\scratch\huilerie-hennane\assets\images"

new_hero_src = os.path.join(brain_dir, "hero_background_new_1781553593019.png")
new_hero_dest = os.path.join(assets_dir, "hero_background.webp")

history_src = os.path.join(assets_dir, "history_ancestors.png")
history_dest = os.path.join(assets_dir, "history_ancestors.webp")

product_src = os.path.join(assets_dir, "product_detail.png")
product_dest = os.path.join(assets_dir, "product_detail.webp")

# Execute
if os.path.exists(new_hero_src):
    convert_to_webp(new_hero_src, new_hero_dest, quality=85)
else:
    print(f"Warning: New hero source image not found at {new_hero_src}")

if os.path.exists(history_src):
    convert_to_webp(history_src, history_dest, quality=80)
else:
    print(f"Warning: History source image not found at {history_src}")

if os.path.exists(product_src):
    convert_to_webp(product_src, product_dest, quality=80)
else:
    print(f"Warning: Product source image not found at {product_src}")

print("Image optimization complete.")
