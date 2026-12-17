#!/usr/bin/env python3
"""Upload a video to Cloudflare Stream and print the line to paste in a story.

Usage: python3 tools/upload-video.py path/to/video.mp4 ["Name of the video"]

Reads the API token from ~/.aws/keys/cloudflare-heymansayman.key.
"""
import base64, json, os, re, sys, urllib.request, urllib.error

API = "https://api.cloudflare.com/client/v4"
ZONE = "heymansayman.org"
CHUNK = 50 * 1024 * 1024  # must be a multiple of 256 KiB
KEY = open(os.path.expanduser("~/.aws/keys/cloudflare-heymansayman.key")).read().strip()


def call(method, url, headers=None, data=None):
    h = {"Authorization": "Bearer " + KEY}
    h.update(headers or {})
    req = urllib.request.Request(url, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        if "not enabled" in body:
            sys.exit("Stream is not turned on for this Cloudflare account yet.")
        sys.exit(f"Cloudflare said {e.code}: {body[:400]}")


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    path = sys.argv[1]
    name = sys.argv[2] if len(sys.argv) > 2 else os.path.basename(path)
    size = os.path.getsize(path)

    _, _, body = call("GET", f"{API}/zones?name={ZONE}")
    account = json.loads(body)["result"][0]["account"]["id"]

    meta = "name " + base64.b64encode(name.encode()).decode()
    _, headers, _ = call("POST", f"{API}/accounts/{account}/stream", {
        "Tus-Resumable": "1.0.0", "Upload-Length": str(size), "Upload-Metadata": meta})
    location = headers["Location"]
    uid = headers.get("stream-media-id") or location.rstrip("/").split("/")[-1].split("?")[0]

    sent = 0
    with open(path, "rb") as f:
        while sent < size:
            chunk = f.read(CHUNK)
            call("PATCH", location, {
                "Tus-Resumable": "1.0.0", "Upload-Offset": str(sent),
                "Content-Type": "application/offset+octet-stream"}, chunk)
            sent += len(chunk)
            print(f"  uploaded {sent * 100 // size}%", file=sys.stderr)

    _, _, body = call("GET", f"{API}/accounts/{account}/stream/{uid}")
    info = json.loads(body)["result"]
    m = re.search(r"customer-([a-z0-9]+)\.cloudflarestream\.com", json.dumps(info))
    print(f"\nVideo ID: {uid}")
    if m:
        print(f'Account code for _config.yml (stream_customer_code): {m.group(1)}')
    print("Cloudflare still has to process the video. That takes a few minutes.")
    print("\nPaste this in the story:\n")
    print('{% include video.html id="' + uid + '" title="' + name.replace('"', "'") + '" %}')


if __name__ == "__main__":
    main()
