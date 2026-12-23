#!/bin/bash
cd /workspace/get-home/trailer-v2/captures
/workspace/pw-venv/bin/python scout.py '#/b3/1' '#/b3/2' '#/b3/3' '#/b3/4' '#/b3/5' '#/b3/6' '#/b4/1' '#/b4/2' '#/b4/3' '#/b4/4' '#/b4/5' '#/b4/6' '#/b5/1' '#/b5/2' '#/b5/3' '#/b5/4' '#/b5/5' '#/b5/6' '#/b6/1' '#/b6/2' '#/b6/3' '#/b6/4' '#/b6/5' '#/b6/6' '#/b7/1' '#/b7/2' '#/b7/3' '#/b7/4' '#/b7/5' '#/b7/6' '#/b10/1' '#/b10/2' '#/b10/3' '#/b10/4' '#/b10/5' '#/b10/6' '#/b11/1' '#/b11/2' '#/b11/3' '#/b11/4' '#/b11/5' '#/b11/6' '#/stories' '#/memories' '#/deck' > scout_log.txt 2>&1
echo EXIT $?
ls scout | wc -l
