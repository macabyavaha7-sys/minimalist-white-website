from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public" / "assets" / "hero"
PROJECT = ROOT / "project-assets" / "hero"

NATURAL = PUBLIC / "guanmu-rock-natural-dark.png"
NATURAL_LIGHT = PUBLIC / "guanmu-rock-natural-light.png"
BINARY = PUBLIC / "guanmu-rock-binary.png"

NATURAL_OUT = PUBLIC / "guanmu-rock-natural-cutout.png"
BINARY_OUT = PUBLIC / "guanmu-rock-binary-cutout.png"


def is_background(pixel, threshold):
    r, g, b = pixel
    luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
    spread = max(pixel) - min(pixel)
    green_bias = g - max(r, b)
    return luma < threshold and spread < 58 and green_bias < 18


def is_light_background(pixel):
    r, g, b = pixel
    luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
    spread = max(pixel) - min(pixel)
    return luma > 226 and spread < 34


def connected_background_mask(image, threshold):
    rgb = image.convert("RGB")
    width, height = rgb.size
    pixels = rgb.load()
    visited = bytearray(width * height)
    queue = deque()

    def push(x, y):
        index = y * width + x
        if visited[index]:
            return
        if is_background(pixels[x, y], threshold):
            visited[index] = 1
            queue.append((x, y))

    for x in range(width):
        push(x, 0)
        push(x, height - 1)
    for y in range(height):
        push(0, y)
        push(width - 1, y)

    while queue:
        x, y = queue.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < width and 0 <= ny < height:
                push(nx, ny)

    return Image.frombytes("L", (width, height), bytes(visited)).point(lambda value: 255 if value else 0)


def connected_light_background_mask(image):
    rgb = image.convert("RGB")
    width, height = rgb.size
    pixels = rgb.load()
    visited = bytearray(width * height)
    queue = deque()

    def push(x, y):
        index = y * width + x
        if visited[index]:
            return
        if is_light_background(pixels[x, y]):
            visited[index] = 1
            queue.append((x, y))

    for x in range(width):
        push(x, 0)
        push(x, height - 1)
    for y in range(height):
        push(0, y)
        push(width - 1, y)

    while queue:
        x, y = queue.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < width and 0 <= ny < height:
                push(nx, ny)

    return Image.frombytes("L", (width, height), bytes(visited)).point(lambda value: 255 if value else 0)


def make_cutout(source, threshold):
    image = Image.open(source).convert("RGBA")
    bg_mask = connected_background_mask(image, threshold)
    expanded = bg_mask.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2.2))
    alpha = ImageChops.subtract(Image.new("L", image.size, 255), expanded)
    alpha = alpha.point(lambda value: 0 if value < 18 else value)
    image.putalpha(alpha)
    return image


def make_natural_cutout_from_light_alpha():
    light = Image.open(NATURAL_LIGHT).convert("RGBA")
    bg_mask = connected_light_background_mask(light)
    expanded = bg_mask.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.4))
    alpha = ImageChops.subtract(Image.new("L", light.size, 255), expanded)
    alpha = alpha.point(lambda value: 0 if value < 14 else value)
    rgb = light.convert("RGB")
    source = rgb.load()
    alpha_pixels = alpha.load()
    width, height = light.size
    for y in range(height):
        for x in range(width):
            r, g, b = source[x, y]
            luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
            spread = max(r, g, b) - min(r, g, b)
            if luma > 238 and spread < 54:
                alpha_pixels[x, y] = 0
    alpha = keep_largest_alpha_component(alpha)
    light.putalpha(alpha)
    return light


def make_binary_code_cutout(size):
    image = Image.open(BINARY).convert("RGBA")
    if image.size != size:
      image = image.resize(size, Image.Resampling.LANCZOS)
    rgb = image.convert("RGB")
    width, height = image.size
    alpha = Image.new("L", image.size, 0)
    source = rgb.load()
    target = alpha.load()
    for y in range(height):
        for x in range(width):
            r, g, b = source[x, y]
            luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
            value = int(max(0, min(255, (luma - 58) * 4.2)))
            if value < 22:
                value = 0
            target[x, y] = value
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.25))
    image.putalpha(alpha)
    return image


def keep_largest_alpha_component(alpha):
    width, height = alpha.size
    pixels = alpha.load()
    visited = bytearray(width * height)
    best = []

    for y in range(height):
        for x in range(width):
            index = y * width + x
            if visited[index] or pixels[x, y] <= 12:
                continue
            component = []
            queue = deque([(x, y)])
            visited[index] = 1
            while queue:
                cx, cy = queue.popleft()
                component.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < width and 0 <= ny < height:
                        nindex = ny * width + nx
                        if not visited[nindex] and pixels[nx, ny] > 12:
                            visited[nindex] = 1
                            queue.append((nx, ny))
            if len(component) > len(best):
                best = component

    output = Image.new("L", alpha.size, 0)
    out = output.load()
    for x, y in best:
        out[x, y] = pixels[x, y]
    return output.filter(ImageFilter.GaussianBlur(0.25))


def union_bbox(*images, margin=18):
    boxes = [image.getchannel("A").getbbox() for image in images]
    boxes = [box for box in boxes if box]
    left = max(0, min(box[0] for box in boxes) - margin)
    top = max(0, min(box[1] for box in boxes) - margin)
    right = min(images[0].width, max(box[2] for box in boxes) + margin)
    bottom = min(images[0].height, max(box[3] for box in boxes) + margin)
    return (left, top, right, bottom)


def save_pair():
    natural = make_natural_cutout_from_light_alpha()
    binary = make_binary_code_cutout(natural.size)
    natural_box = natural.getchannel("A").getbbox()
    left = max(0, natural_box[0] - 18)
    top = max(0, natural_box[1] - 18)
    right = min(natural.width, natural_box[2] + 18)
    bottom = min(natural.height, natural_box[3] + 18)
    crop = (left, top, right, bottom)

    natural = natural.crop(crop)
    binary = binary.crop(crop)

    NATURAL_OUT.parent.mkdir(parents=True, exist_ok=True)
    natural.save(NATURAL_OUT)
    binary.save(BINARY_OUT)

    PROJECT.mkdir(parents=True, exist_ok=True)
    natural.save(PROJECT / NATURAL_OUT.name)
    binary.save(PROJECT / BINARY_OUT.name)

    print(
        {
            "crop": crop,
            "natural_size": natural.size,
            "binary_size": binary.size,
            "natural_bbox": natural.getchannel("A").getbbox(),
            "binary_bbox": binary.getchannel("A").getbbox(),
        }
    )


if __name__ == "__main__":
    save_pair()
