#!/usr/bin/env python3
# Copyright 2026 Qwen Team
# SPDX-License-Identifier: Apache-2.0
"""Check a categorical chart palette or an ordered ramp against its surface."""

import argparse
import math
import re

# Public-domain Oklab conversion from Björn Ottosson.
SRGB_TO_LMS = (
    (0.4122214708, 0.5363325363, 0.0514459929),
    (0.2119034982, 0.6806995451, 0.1073969566),
    (0.0883024619, 0.2817188376, 0.6299787005),
)
LMS_TO_OKLAB = (
    (0.2104542553, 0.793617785, -0.0040720468),
    (1.9779984951, -2.428592205, 0.4505937099),
    (0.0259040371, 0.7827717662, -0.808675766),
)

# Linear sRGB simulation matrices at severity 1.0, Machado et al.
CVD = {
    "Protan": (
        (0.152286, 1.052583, -0.204868),
        (0.114503, 0.786281, 0.099216),
        (-0.003882, -0.048116, 1.051998),
    ),
    "Deutan": (
        (0.367322, 0.860646, -0.227968),
        (0.280085, 0.672501, 0.047413),
        (-0.01182, 0.04294, 0.968881),
    ),
    "Tritan": (
        (1.255528, -0.076749, -0.178779),
        (-0.078411, 0.930809, 0.147602),
        (0.004733, 0.691367, 0.3039),
    ),
}
MODES = {
    "light": ("#ffffff", (0.43, 0.78)),
    "dark": ("#191919", (0.48, 0.70)),
}


def linear_rgb(hex_color):
    if not re.fullmatch(r"#[a-fA-F0-9]{6}", hex_color):
        raise ValueError(f"Invalid hex color {hex_color!r}")
    digits = hex_color[1:]
    channels = [int(digits[index:index + 2], 16) / 255 for index in (0, 2, 4)]
    return tuple(
        value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
        for value in channels
    )


def dot(left, right):
    return sum(a * b for a, b in zip(left, right))


def transform(matrix, color):
    return tuple(dot(row, color) for row in matrix)


def oklab(color):
    roots = tuple(channel ** (1 / 3) for channel in transform(SRGB_TO_LMS, color))
    return transform(LMS_TO_OKLAB, roots)


def contrast(color, surface):
    weights = (0.2126, 0.7152, 0.0722)
    first = dot(weights, color) + 0.05
    second = dot(weights, surface) + 0.05
    return max(first, second) / min(first, second)


def weakest_pair(colors, all_pairs):
    return min(
        (math.dist(colors[left], colors[right]), left, right)
        for left in range(len(colors) - 1)
        for right in range(left + 1, len(colors) if all_pairs else left + 2)
    )


def hue_spread(labs):
    hues = sorted(math.degrees(math.atan2(b, a)) % 360 for _, a, b in labs)
    gaps = [after - before for before, after in zip(hues, hues[1:])]
    gaps.append(hues[0] + 360 - hues[-1])
    return 360 - max(gaps)


def validate(options):
    default_surface, band = MODES[options.mode]
    swatches = [color.strip() for color in options.palette.split(",")]
    colors = [linear_rgb(color) for color in swatches]
    surface = linear_rgb(default_surface if options.surface is None else options.surface)
    labs = [oklab(color) for color in colors]
    ratios = [contrast(color, surface) for color in colors]
    failed = False

    def report(status, message):
        nonlocal failed
        print(f"{status:<5} {message}")
        failed |= status == "FAIL"

    worst_ratio = min(ratios)
    ratio_label = f"surface contrast {worst_ratio:.2f}:1 at {swatches[ratios.index(worst_ratio)]}"
    if options.ordinal:
        if len(colors) < 2:
            raise ValueError("An ordered ramp requires at least two swatches")
        steps = [after[0] - before[0] for before, after in zip(labs, labs[1:])]
        ordered = all(step > 0 for step in steps) or all(step < 0 for step in steps)
        step = min(map(abs, steps))
        report("PASS" if ordered and step >= 0.06 else "FAIL",
               f"ordered lightness step {step:.3f} (minimum 0.06)")
        report("PASS" if worst_ratio >= 2 else "FAIL", ratio_label)
        spread = hue_spread(labs)
        report("PASS" if spread <= 40 else "FAIL", f"hue spread {spread:.1f}°")
        return int(failed)

    for swatch, (lightness, a, b) in zip(swatches, labs):
        chroma = math.hypot(a, b)
        fits = band[0] <= lightness <= band[1] and chroma >= 0.1
        report("PASS" if fits else "FAIL", f"{swatch} L={lightness:.3f} C={chroma:.3f}")
    if worst_ratio < 3:
        report("WARN", ratio_label + " (add visible labels or a table)")
    else:
        report("PASS", ratio_label)

    def pair_label(pair):
        distance, left, right = pair
        return f"{swatches[left]} / {swatches[right]} delta {distance * 100:.1f}"

    if len(colors) > 1:
        all_pairs = options.pairs == "all"
        normal = weakest_pair(labs, all_pairs)
        report("PASS" if normal[0] >= 0.15 else "FAIL", "normal vision " + pair_label(normal))
        for name, matrix in CVD.items():
            simulated = [
                oklab(tuple(min(1, max(0, channel)) for channel in transform(matrix, color)))
                for color in colors
            ]
            weakest = weakest_pair(simulated, all_pairs)
            status = "FAIL" if weakest[0] < 0.06 else "WARN" if weakest[0] < 0.08 else "PASS"
            report("INFO" if name == "Tritan" else status,
                   f"{name} separation {pair_label(weakest)}")
    return int(failed)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("palette", help="comma-separated hex colors")
    parser.add_argument("--mode", choices=MODES, default="light")
    parser.add_argument("--surface", help="chart background hex color")
    parser.add_argument("--pairs", choices=("adjacent", "all"), default="adjacent")
    parser.add_argument("--ordinal", action="store_true")
    try:
        raise SystemExit(validate(parser.parse_args()))
    except ValueError as error:
        parser.error(str(error))
