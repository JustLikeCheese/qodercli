#!/usr/bin/env node
/**
 * @license
 * Copyright 2026 Qwen Team
 * SPDX-License-Identifier: Apache-2.0
 */

// Linear sRGB to Oklab from Björn Ottosson's public-domain implementation.
const SRGB_TO_LMS = [
  [0.4122214708, 0.5363325363, 0.0514459929],
  [0.2119034982, 0.6806995451, 0.1073969566],
  [0.0883024619, 0.2817188376, 0.6299787005],
];
const LMS_TO_OKLAB = [
  [0.2104542553, 0.793617785, -0.0040720468],
  [1.9779984951, -2.428592205, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.808675766],
];

// Linear sRGB simulation matrices at severity 1.0, Machado et al.
const CVD = {
  Protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  Deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  Tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};
const MODES = {
  light: { surface: '#ffffff', lightness: [0.43, 0.78] },
  dark: { surface: '#191919', lightness: [0.48, 0.7] },
};

function linearRgb(hex) {
  if (!/^#[a-f0-9]{6}$/i.test(hex)) {
    throw new Error('Invalid hex color ' + JSON.stringify(hex));
  }
  const digits = hex.slice(1);
  const pairs = digits.match(/../g);
  return pairs.map((pair) => {
    const channel = Number.parseInt(pair, 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
}

function dot(left, right) {
  return left.reduce((sum, value, index) => sum + value * right[index], 0);
}

function transform(matrix, color) {
  return matrix.map((row) => dot(row, color));
}

function oklab(color) {
  const roots = transform(SRGB_TO_LMS, color).map(Math.cbrt);
  return transform(LMS_TO_OKLAB, roots);
}

function contrast(color, surface) {
  const weights = [0.2126, 0.7152, 0.0722];
  const first = dot(weights, color) + 0.05;
  const second = dot(weights, surface) + 0.05;
  return Math.max(first, second) / Math.min(first, second);
}

function weakestPair(colors, allPairs) {
  let weakest = { distance: Infinity };
  for (let left = 0; left < colors.length - 1; left += 1) {
    const end = allPairs ? colors.length : left + 2;
    for (let right = left + 1; right < end; right += 1) {
      const delta = colors[left].map(
        (channel, index) => channel - colors[right][index],
      );
      const distance = Math.hypot(...delta);
      if (distance < weakest.distance) weakest = { distance, left, right };
    }
  }
  return weakest;
}

function hueSpread(labs) {
  const hues = labs
    .map(([, a, b]) => ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360)
    .sort((left, right) => left - right);
  const gaps = hues.slice(1).map((hue, index) => hue - hues[index]);
  gaps.push(hues[0] + 360 - hues.at(-1));
  return 360 - Math.max(...gaps);
}

function validate(palette, options) {
  const { mode, pairs, ordinal } = options;
  if (!Object.hasOwn(MODES, mode)) throw new Error('Use --mode light or dark');
  if (pairs !== 'adjacent' && pairs !== 'all')
    throw new Error('Use --pairs adjacent or all');
  const swatches = palette.split(',').map((color) => color.trim());
  const colors = swatches.map(linearRgb);
  const surface = linearRgb(options.surface ?? MODES[mode].surface);
  const labs = colors.map(oklab);
  const ratios = colors.map((color) => contrast(color, surface));
  let failed = false;

  function report(status, message) {
    console.log(status.padEnd(5) + ' ' + message);
    if (status === 'FAIL') failed = true;
  }

  function minimumRatio() {
    const worst = Math.min(...ratios);
    return (
      'surface contrast ' +
      worst.toFixed(2) +
      ':1 at ' +
      swatches[ratios.indexOf(worst)]
    );
  }

  if (ordinal) {
    if (colors.length < 2)
      throw new Error('An ordered ramp requires at least two swatches');
    const steps = labs.slice(1).map(([lightness], i) => lightness - labs[i][0]);
    const ordered =
      steps.every((step) => step > 0) || steps.every((step) => step < 0);
    const smallestStep = Math.min(...steps.map(Math.abs));
    report(
      ordered && smallestStep >= 0.06 ? 'PASS' : 'FAIL',
      'ordered lightness step ' + smallestStep.toFixed(3) + ' (minimum 0.06)',
    );
    report(Math.min(...ratios) >= 2 ? 'PASS' : 'FAIL', minimumRatio());
    const spread = hueSpread(labs);
    report(
      spread <= 40 ? 'PASS' : 'FAIL',
      'hue spread ' + spread.toFixed(1) + '°',
    );
    return failed ? 1 : 0;
  }

  const band = MODES[mode].lightness;
  for (const [i, [lightness, a, b]] of labs.entries()) {
    const chroma = Math.hypot(a, b);
    const fits = lightness >= band[0] && lightness <= band[1] && chroma >= 0.1;
    report(
      fits ? 'PASS' : 'FAIL',
      swatches[i] + ' L=' + lightness.toFixed(3) + ' C=' + chroma.toFixed(3),
    );
  }
  const worstRatio = Math.min(...ratios);
  report(
    worstRatio < 3 ? 'WARN' : 'PASS',
    minimumRatio() + (worstRatio < 3 ? ' (add visible labels or a table)' : ''),
  );

  if (colors.length > 1) {
    const allPairs = pairs === 'all';
    const normal = weakestPair(labs, allPairs);
    const pairLabel = ({ left, right, distance }) =>
      swatches[left] +
      ' / ' +
      swatches[right] +
      ' delta ' +
      (distance * 100).toFixed(1);
    report(
      normal.distance >= 0.15 ? 'PASS' : 'FAIL',
      'normal vision ' + pairLabel(normal),
    );
    for (const [name, matrix] of Object.entries(CVD)) {
      const simulated = colors.map((color) =>
        oklab(
          transform(matrix, color).map((channel) =>
            Math.min(1, Math.max(0, channel)),
          ),
        ),
      );
      const weakest = weakestPair(simulated, allPairs);
      const status =
        weakest.distance < 0.06
          ? 'FAIL'
          : weakest.distance < 0.08
            ? 'WARN'
            : 'PASS';
      report(
        name === 'Tritan' ? 'INFO' : status,
        name + ' separation ' + pairLabel(weakest),
      );
    }
  }
  return failed ? 1 : 0;
}

async function main() {
  const { parseArgs } = await import('node:util');
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      mode: { type: 'string', default: 'light' },
      surface: { type: 'string' },
      pairs: { type: 'string', default: 'adjacent' },
      ordinal: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    console.log(
      'Usage: node validate_palette.js "#RRGGBB,..." [--mode light|dark] [--surface "#RRGGBB"] [--pairs adjacent|all] [--ordinal]',
    );
    return;
  }
  if (positionals.length !== 1)
    throw new Error('Supply one comma-separated list of hex colors');
  process.exitCode = validate(positionals[0], values);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 2;
});
