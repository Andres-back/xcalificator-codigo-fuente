"""Regresión de CVE-2026-137940 con imágenes sintéticas de un píxel."""
from importlib.metadata import version

from PIL import Image, ImageMath, features


def test_reviewed_pillow_build_supports_image_formats_and_fonts():
    assert version("Pillow") == "13.1.0.dev0"
    for feature in ("jpg", "zlib", "libtiff", "webp", "freetype2"):
        assert features.check(feature), feature


def test_image_math_handles_signed_integer_boundary():
    minimum = -(2**31)
    dividend = Image.new("I", (1, 1), minimum)
    divisor = Image.new("I", (1, 1), -1)
    quotient = ImageMath.lambda_eval(lambda images: images["a"] / images["b"], a=dividend, b=divisor)
    remainder = ImageMath.lambda_eval(lambda images: images["a"] % images["b"], a=dividend, b=divisor)
    assert quotient.getpixel((0, 0)) == minimum
    assert remainder.getpixel((0, 0)) == 0
