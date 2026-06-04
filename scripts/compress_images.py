import os
from PIL import Image

def compress_images():
    src_dir = "/home/snow/projects/Plokitch-web/src/assets/images"
    
    if not os.path.exists(src_dir):
        print(f"Source directory {src_dir} does not exist.")
        return
        
    for filename in os.listdir(src_dir):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png')):
            file_path = os.path.join(src_dir, filename)
            # Define output path as webp
            name, ext = os.path.splitext(filename)
            webp_filename = f"{name}.webp"
            webp_path = os.path.join(src_dir, webp_filename)
            
            try:
                with Image.open(file_path) as img:
                    # Compress and save as webp
                    img.save(webp_path, "WEBP", quality=75)
                    original_size = os.path.getsize(file_path)
                    webp_size = os.path.getsize(webp_path)
                    reduction = (original_size - webp_size) / original_size * 100
                    print(f"Converted {filename} ({original_size/1024:.1f} KB) to {webp_filename} ({webp_size/1024:.1f} KB) - Reduced by {reduction:.1f}%")
            except Exception as e:
                print(f"Failed to process {filename}: {e}")

if __name__ == "__main__":
    compress_images()
