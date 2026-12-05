"""Import the exact PO-approved GI-UX-006 v0.4 archive; no network or commits."""
import hashlib
import pathlib
import sys
import zipfile
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parents[2]
TARGET = ROOT / "public/assets/cats/prestige-maine-coon"
EXPECTED_ZIP = "7e0c6066fd1510866600b7e54355f29cec2a7b2c03e24771bed6268c91570d00"
EXPECTED = {
    "body.svg": "79206422c7a0ae92055cc8259d843ff78b8d9d04",
    "collar.svg": "06624b40faa5c73f77eee1a86eef4e76af1474d3",
    "eyes-blink.svg": "e56eed92bffe7242c48c9f93da56e04458966acf",
    "eyes-idle.svg": "bcfb0eb86f23f213f7774472c49780cef8102a0d",
    "eyes-petted.svg": "e56eed92bffe7242c48c9f93da56e04458966acf",
    "head-mane.svg": "833a909e98abd8d24bdcdab10375bfe02d76c0b3",
    "idle-animated.svg": "331cf2c4636979f215636d92c394b90bc794aeb1",
    "idle-preview.svg": "2d8ca12a76f47cfa2a096db2eb208a6b5bbe8a16",
    "petted-animated.svg": "bd1e37bd8f8512f6e497da74a92951025ba483a9",
    "petted-preview.svg": "8768ece46307e37c31c3819242414641d5067deb",
    "purr-effect.svg": "664f54d40d25f131933c69411987bfde44d17c64",
    "purring-animated.svg": "01124578b2ee77be8a8f9de5ddd06c7f731ae8c7",
    "purring-preview.svg": "a95193f73052622eb4193c6ffe782e0e51d3b9af",
    "tail-idle.svg": "0813695858d19055e670ad4140f15b73eb9e7d2b",
    "tail-lowered.svg": "a5b009e9d7e1d334a1b3fa836244652ec7f962ac",
    "tail-raised.svg": "c9687192c7047d9120747ef0c8a97beefabd9aea",
    "tail.svg": "70f7cc25c564e2e49243c7c3813d14c6e397070d"
}
def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python design/tools/import-prestige-maine-coon.py APPROVED.zip")
    archive = pathlib.Path(sys.argv[1])
    if hashlib.sha256(archive.read_bytes()).hexdigest() != EXPECTED_ZIP:
        raise SystemExit("ZIP SHA-256 mismatch; refusing import")
    with zipfile.ZipFile(archive) as z:
        if sorted(n for n in z.namelist() if n.endswith(".svg")) != sorted(EXPECTED):
            raise SystemExit("SVG inventory mismatch")
        data = {n: z.read(n) for n in EXPECTED}
    for n, content in data.items():
        digest = hashlib.sha1(b"blob " + str(len(content)).encode() + b"\0" + content).hexdigest()
        if digest != EXPECTED[n]:
            raise SystemExit("Git blob mismatch: " + n)
        ET.fromstring(content)
        dest = TARGET / n
        if dest.exists() and dest.read_bytes() != content:
            raise SystemExit("Conflicting existing asset: " + str(dest))
    TARGET.mkdir(parents=True, exist_ok=True)
    for n, content in data.items():
        (TARGET / n).write_bytes(content)
    print("Imported and verified", len(data), "SVGs into", TARGET)
if __name__ == "__main__":
    main()
