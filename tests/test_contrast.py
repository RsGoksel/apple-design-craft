"""Focused regression tests; run: python3 -m unittest discover -s tests -p 'test_*.py'."""
import importlib.util
from pathlib import Path
import subprocess
import sys
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'skills/apple-design-craft/scripts/contrast.py'
spec = importlib.util.spec_from_file_location('contrast', SCRIPT)
contrast = importlib.util.module_from_spec(spec)
spec.loader.exec_module(contrast)


class ContrastTests(unittest.TestCase):
    def test_black_white_reference(self):
        self.assertAlmostEqual(contrast.check('#000 on #fff')[0], 21)

    def test_midgray_backdrop_cannot_be_proved_by_endpoints(self):
        # Both opaque endpoints pass 4.5:1; an intermediate backdrop is exactly 1:1.
        self.assertGreater(contrast.check('#757575 on #fff0 over #000')[0], 4.5)
        self.assertGreater(contrast.check('#757575 on #fff0 over #fff')[0], 4.5)
        self.assertAlmostEqual(contrast.check('#757575 on #fff0 over #757575')[0], 1)
        with self.assertRaisesRegex(ValueError, 'requires an opaque backdrop'):
            contrast.check('#757575 on #fff0')

    def test_explicit_surface_alpha_is_composited(self):
        actual = contrast.check('#000 on #ffffff80 over #000')[0]
        self.assertAlmostEqual(actual, contrast.check('#000 on #808080')[0])

    def test_translucent_foreground_is_composited(self):
        self.assertAlmostEqual(contrast.check('#0008 on #fff')[0], contrast.check('#777 on #fff')[0])

    def test_rgb_percentages(self):
        self.assertEqual(contrast.parse('rgb(100% 0% 0% / 50%)'), (255, 0, 0, .5))

    def test_backdrop_must_be_opaque(self):
        with self.assertRaisesRegex(ValueError, 'backdrop must be opaque'):
            contrast.check('#000 on #fff8 over #0008')

    def test_cli_returns_nonpassing_for_unknown_and_low_contrast(self):
        self.assertEqual(subprocess.run([sys.executable, SCRIPT, '#757575 on #fff0'], capture_output=True).returncode, 2)
        self.assertEqual(subprocess.run([sys.executable, SCRIPT, '#777 on #777'], capture_output=True).returncode, 1)
        self.assertEqual(subprocess.run([sys.executable, SCRIPT, '--min', '0', '#000 on #fff'], capture_output=True).returncode, 2)


if __name__ == '__main__':
    unittest.main()
