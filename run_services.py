import os
import signal
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
API_DIRECTORY = ROOT / "services" / "api"
PORT = os.getenv("PORT", "8080")


def main() -> int:
    environment = os.environ.copy()

    def stop_services(_signal, _frame):
        raise KeyboardInterrupt

    signal.signal(signal.SIGINT, stop_services)
    signal.signal(signal.SIGTERM, stop_services)
    api = subprocess.Popen(
        [
            sys.executable, "-m", "uvicorn", "main:app",
            "--host", "127.0.0.1", "--port", "8000",
        ],
        cwd=API_DIRECTORY,
        env=environment,
    )
    web = subprocess.Popen(
        [
            "node", "node_modules/next/dist/bin/next", "start",
            "--hostname", "0.0.0.0", "--port", PORT,
        ],
        cwd=ROOT,
        env=environment,
    )

    try:
        while True:
            if api.poll() is not None:
                return api.returncode or 1
            if web.poll() is not None:
                return web.returncode or 1
            time.sleep(0.25)
    except KeyboardInterrupt:
        return 0
    finally:
        for process in (web, api):
            if process.poll() is None:
                process.send_signal(signal.SIGTERM)
        for process in (web, api):
            if process.poll() is None:
                try:
                    process.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.wait()


if __name__ == "__main__":
    raise SystemExit(main())
