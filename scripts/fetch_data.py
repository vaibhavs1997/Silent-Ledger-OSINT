"""Fetch and normalize external indicators into public/data/metrics.json."""

from pathlib import Path


def main() -> None:
    output = Path(__file__).parent.parent / "public" / "data" / "metrics.json"
    print(f"Data fetch stub ready; output target: {output}")


if __name__ == "__main__":
    main()
