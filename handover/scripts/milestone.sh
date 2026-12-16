#!/bin/bash
# usage: milestone.sh M8 "message"   commits, pushes staging, runs all tests in a clean worktree (background), writes the store note
set -e
M=$1; MSG=$2
cd /workspace/get-home/app
rm -f tests/_measure.mjs tests/_measure2.mjs tests/_sig.mjs
git add -A
git commit -q -m "$M: $MSG" || true
git -c credential.helper= -c credential.helper='!f(){ echo username=x-access-token; echo "password=$GH_GETHOME_TOKEN"; }; f' push -q origin staging 2>&1 | grep -v -i token || true
SHA=$(git rev-parse --short HEAD)
W=/tmp/gh-wt-$M; rm -rf $W; git worktree prune; git worktree add -q --detach $W HEAD
ln -s /workspace/get-home/app/tests/node_modules $W/tests/node_modules
S=/cursor/stores/store-49ca7d78-569e-4998-ae6a-7e1337241c96/get-home/milestones; mkdir -p $S
( cd $W/tests; for t in m*.test.mjs; do echo "$t: $(node $t 2>&1 | tail -1)"; done > /workspace/get-home/v05-work/tests-$M.txt 2>&1;
  { echo "# Get Home v05 milestone $M"; echo "Committed $(date '+%a %b %d %Y %I:%M %p ET') on staging ($SHA): $MSG"; echo; echo "## All tests (clean worktree)"; cat /workspace/get-home/v05-work/tests-$M.txt; } > $S/v05-$M.md ) > /dev/null 2>&1 &
echo "committed $SHA; tests running in background"
