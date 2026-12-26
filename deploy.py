#!/usr/bin/env python3
"""Deploy the course to GitHub Pages.

Reads the repo-scoped GitHub deploy token from the Instinct vault copy
(private file written by the vault) and pushes the current tree to main.
Pages rebuilds from the repo root; give it 45-75 seconds before checking
the live URL.

Usage: python3 deploy.py "commit message"
"""
import os
import subprocess
import sys

REPO = "galalahmedacc-create/german-from-zero"
TOKEN_FILE = "/home/sandbox/.vault/github-deploy-token-78c715/password"
ROOT = os.path.dirname(os.path.abspath(__file__))


def run(args, **kw):
    return subprocess.run(args, cwd=ROOT, check=True, capture_output=True, text=True, **kw)


def main():
    msg = sys.argv[1] if len(sys.argv) > 1 else "update course"
    with open(TOKEN_FILE, "r", encoding="utf-8") as fh:
        token = fh.read().strip()
    if not token:
        sys.exit("deploy: empty token file")

    run(["git", "add", "-A"])
    # commit only if there is something staged
    staged = run(["git", "diff", "--cached", "--name-only"]).stdout.strip()
    if staged:
        run(["git", "-c", "user.name=galalahmedacc-create",
             "-c", "user.email=galalahmedacc-create@users.noreply.github.com",
             "commit", "-m", msg])
        print("committed:", msg)
        for line in staged.splitlines():
            print("  +", line)
    else:
        print("nothing to commit")

    url = "https://x-access-token:%s@github.com/%s.git" % (token, REPO)
    out = subprocess.run(["git", "push", url, "main"], cwd=ROOT,
                         capture_output=True, text=True)
    # never echo the remote URL: it carries the token
    sys.stdout.write((out.stdout or "").replace(token, "***"))
    sys.stderr.write((out.stderr or "").replace(token, "***"))
    if out.returncode != 0:
        sys.exit(out.returncode)
    print("pushed to main")


if __name__ == "__main__":
    main()
