from __future__ import annotations

import csv
import shutil
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / 'tests/e2e/visual-baselines'
CANDIDATES = ROOT / '.review-candidates'
OUTPUT = ROOT / 'docs/phase-6-1-visual-review'
for folder in ('originals', 'candidates', 'diffs', 'contact-sheets'):
    (OUTPUT / folder).mkdir(parents=True, exist_ok=True)

files = sorted(ORIGINALS.glob('*.png'))
rows: list[dict[str, object]] = []
for path in files:
    candidate = CANDIDATES / path.name
    if not candidate.exists():
        raise FileNotFoundError(candidate)
    original_img = Image.open(path).convert('RGBA')
    candidate_img = Image.open(candidate).convert('RGBA')
    if original_img.size != candidate_img.size:
        raise ValueError(f'{path.name}: dimensions differ {original_img.size} vs {candidate_img.size}')
    difference = ImageChops.difference(original_img, candidate_img).convert('RGB')
    changed = sum(1 for px in difference.getdata() if px != (0, 0, 0))
    total = original_img.width * original_img.height
    ratio = changed / total
    bbox = difference.getbbox()

    shutil.copy2(path, OUTPUT / 'originals' / path.name)
    shutil.copy2(candidate, OUTPUT / 'candidates' / candidate.name)
    # Preserve pixel geometry; emphasize changed pixels in red, leave unchanged pixels dim.
    diff_pixels = Image.new('RGB', original_img.size, (28, 31, 36))
    diff_pixels.paste((255, 56, 56), mask=difference.convert('L').point(lambda value: 255 if value else 0))
    diff_pixels.save(OUTPUT / 'diffs' / path.name, optimize=True)
    rows.append({'file': path.name, 'width': original_img.width, 'height': original_img.height,
                 'changed_pixels': changed, 'total_pixels': total, 'ratio_percent': ratio * 100,
                 'difference_bbox': bbox})

with (OUTPUT / 'comparison.csv').open('w', newline='', encoding='utf-8') as stream:
    writer = csv.DictWriter(stream, fieldnames=rows[0].keys())
    writer.writeheader()
    writer.writerows(rows)

font = ImageFont.load_default()
thumb_width = 300
block_height = 236
per_sheet = 10
for sheet_no in range((len(rows) + per_sheet - 1) // per_sheet):
    chunk = rows[sheet_no * per_sheet:(sheet_no + 1) * per_sheet]
    sheet = Image.new('RGB', (thumb_width * 3, block_height * len(chunk)), '#f4f1e8')
    draw = ImageDraw.Draw(sheet)
    for row_no, row in enumerate(chunk):
        y = row_no * block_height
        name = str(row['file'])
        draw.text((4, y + 2), f"{name} · {row['ratio_percent']:.2f}%", fill='#111', font=font)
        for col, folder in enumerate(('originals', 'candidates', 'diffs')):
            with Image.open(OUTPUT / folder / name) as source:
                image = source.convert('RGB')
                image.thumbnail((thumb_width - 8, 202))
                x = col * thumb_width + 4
                label_y = y + 20
                draw.text((x, label_y), ('Original', 'Candidate', 'Difference')[col], fill='#111', font=font)
                sheet.paste(image, (x, label_y + 14))
    sheet.save(OUTPUT / 'contact-sheets' / f'comparison-{sheet_no + 1}.jpg', quality=88)

print(f'Generated {len(rows)} original/candidate/difference triplets and {(len(rows)+per_sheet-1)//per_sheet} contact sheets in {OUTPUT}')
