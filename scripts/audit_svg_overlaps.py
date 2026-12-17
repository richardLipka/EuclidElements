"""Audit SVG text-label bounding-box overlaps across all 606 previews in data/svg_previews.json."""
import json, re
from collections import Counter

TEXT_RE = re.compile(r'<text\s+([^>]+)>([^<]*)</text>')
ATTR_RE = re.compile(r'([\w-]+)="([^"]*)"')


def estimate_bbox(attrs, txt):
    x = float(attrs.get("x", 0))
    y = float(attrs.get("y", 0))
    fs = float(attrs.get("font-size", 14))
    anchor = attrs.get("text-anchor", "start")
    w = max(fs * 0.65, len(txt) * fs * 0.58)
    h = fs * 0.92
    if anchor == "middle":
        x1, x2 = x - w / 2, x + w / 2
    elif anchor == "end":
        x1, x2 = x - w, x
    else:
        x1, x2 = x, x + w
    # SVG text y is baseline; box sits ~[y - 0.78*h, y + 0.14*h]
    y1, y2 = y - h * 0.78, y + h * 0.14
    return (x1, y1, x2, y2, txt, fs)


def overlaps(a, b, pad=1.0):
    return not (a[2] + pad <= b[0] or b[2] + pad <= a[0] or a[3] + pad <= b[1] or b[3] + pad <= a[1])


def main():
    data = json.load(open("data/svg_previews.json", encoding="utf-8"))
    total_svgs = len(data)
    svgs_with_overlap = 0
    total_pairs = 0
    by_book = Counter()
    worst = []

    for pid, obj in data.items():
        svg = obj.get("svg", "") if isinstance(obj, dict) else str(obj)
        boxes = []
        for m in TEXT_RE.finditer(svg):
            attrs = dict(ATTR_RE.findall(m.group(1)))
            txt = m.group(2).strip()
            if not txt:
                continue
            boxes.append(estimate_bbox(attrs, txt))
        cnt = 0
        sample = []
        for i in range(len(boxes)):
            for j in range(i + 1, len(boxes)):
                if overlaps(boxes[i], boxes[j]):
                    cnt += 1
                    if len(sample) < 3:
                        sample.append((boxes[i][4], boxes[j][4]))
        if cnt > 0:
            svgs_with_overlap += 1
            total_pairs += cnt
            bk = pid.split(".")[0]
            by_book[bk] += 1
            worst.append((cnt, pid, len(boxes), sample))

    print(f"Previews audited: {total_svgs} | SVGs with >=1 overlap: {svgs_with_overlap} | Total overlapping pairs: {total_pairs}")
    print("Overlapping SVGs by prefix:", dict(by_book.most_common()))
    print("Top 15 worst previews:")
    for cnt, pid, nb, samp in sorted(worst, reverse=True)[:15]:
        print(f"  {pid:<10} overlaps={cnt:>3} (texts={nb:>2}) | samples={samp}")


if __name__ == "__main__":
    main()
