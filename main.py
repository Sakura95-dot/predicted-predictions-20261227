"""Harbor calm forecast sandbox entrypoint, authored for this race."""
import os
from pathlib import Path
def main() -> int:
    bot = Path(os.environ.get("MAKEFUN_BOT_DIR", "/bot"))
    out = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    out.mkdir(parents=True, exist_ok=True)
    data = (bot / "PREDICTED.json").read_text()
    dst = out / "PREDICTED.json"
    dst.write_text(data)
    dst.chmod(0o644)
    print("forecast receipt written")
    return 0
if __name__ == "__main__":
    raise SystemExit(main())
