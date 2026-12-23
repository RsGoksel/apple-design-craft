#!/usr/bin/env python3
"""Check WCAG contrast, including text on translucent surfaces.

Usage:
  contrast.py "#6e6e73 on #f5f5f7"
  contrast.py "#1d1d1f on #ffffffb8 over #000000" "#fff on #0071e3"
  contrast.py --min 3 "#86868b on #ffffff"
  contrast.py "#1d1d1f on rgb(255 255 255 / 0.72) over #000"

A color is #rgb, #rrggbb, #rrggbbaa, rgb(...), or rgba(...). "over" gives the backdrop behind a
translucent surface. A translucent surface requires an explicit opaque backdrop:
black and white endpoints alone cannot establish its worst contrast. Exits with 1
if any pair is below --min (default 4.5), or 2 for invalid/unknown inputs.
"""
import argparse
import re
import sys

COLOR = r"(rgba?\([^)]*\)|\S+)"
PAIR = re.compile(rf"^\s*{COLOR}\s+on\s+{COLOR}(?:\s+over\s+{COLOR})?\s*$", re.I)


def parse(text):
    """Return (r, g, b, alpha), with channels 0-255 and alpha 0-1."""
    call = re.fullmatch(r"rgba?\(([^)]*)\)", text, re.I)
    if call:
        parts = re.split(r"[\s,/]+", call[1].strip())
        if len(parts) not in (3, 4):
            raise ValueError(f"not a valid color: {text}")
        scale = lambda part, full: float(part[:-1]) / 100 * full if part.endswith("%") else float(part)
        channels = [scale(part, 255) for part in parts[:3]]
        alpha = scale(parts[3], 1) if len(parts) == 4 else 1.0
        if not all(0 <= c <= 255 for c in channels) or not 0 <= alpha <= 1:
            raise ValueError(f"color out of range: {text}")
        return (*channels, alpha)
    digits = text.lstrip("#")
    if len(digits) in (3, 4):
        digits = "".join(c * 2 for c in digits)
    if len(digits) not in (6, 8) or not re.fullmatch(r"[0-9a-fA-F]+", digits):
        raise ValueError(f"not a hex or rgb() color: {text}")
    values = [int(digits[i:i + 2], 16) for i in range(0, len(digits), 2)]
    return (*values[:3], values[3] / 255 if len(values) == 4 else 1.0)


def blend(top, bottom):
    """Composite top over an opaque bottom color."""
    alpha = top[3]
    return (*(top[i] * alpha + bottom[i] * (1 - alpha) for i in range(3)), 1.0)


def luminance(color):
    channels = [c / 255 for c in color[:3]]
    r, g, b = (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(foreground, surface, backdrop):
    background = blend(surface, backdrop)
    light, dark = sorted((luminance(blend(foreground, background)), luminance(background)), reverse=True)
    return (light + 0.05) / (dark + 0.05)


def check(pair):
    match = PAIR.match(pair)
    if not match:
        raise ValueError(f'expected "COLOR on COLOR [over COLOR]", got: {pair}')
    foreground, surface = parse(match[1]), parse(match[2])
    if match[3]:
        backdrop = parse(match[3])
        if backdrop[3] < 1:
            raise ValueError(f"the backdrop must be opaque: {match[3]}")
        return ratio(foreground, surface, backdrop), ""
    if surface[3] == 1:
        return ratio(foreground, surface, surface), ""
    raise ValueError("a translucent surface requires an opaque backdrop via 'over COLOR'; black/white endpoints cannot prove contrast")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("pairs", nargs="+", metavar="PAIR")
    parser.add_argument("--min", type=float, default=4.5, help="required ratio (default: 4.5)")
    args = parser.parse_args()
    if not 1 <= args.min <= 21:
        parser.error("--min must be between 1 and 21")
    failed = False
    for pair in args.pairs:
        try:
            value, note = check(pair)
        except ValueError as error:
            parser.error(str(error))
        passed = value >= args.min
        failed |= not passed
        # Floor to two decimals so 4.499 is never shown as a passing 4.50.
        print(f"{'PASS' if passed else 'FAIL'}  {int(value * 100) / 100:5.2f}:1  {pair}{note}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
