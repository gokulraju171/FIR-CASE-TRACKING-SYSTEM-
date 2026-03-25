@echo off
echo Installing GitHub CLI...
winget install --id GitHub.cli -e --accept-package-agreements --accept-source-agreements --silent

echo Refreshing PATH...
set PATH=%PATH%;C:\Program Files\Git\bin;C:\Program Files\Git\cmd

echo Authenticate GitHub CLI (follow prompts)...
gh auth login

echo Creating branch, committing changes, pushing, creating PR...
git add .
git commit -m "blackboxai: finalize TODO.md for FIR system upload by BLACKBOXAI"
git checkout -b blackboxai/blackboxai-finalize-todo
git push -u origin blackboxai/blackboxai-finalize-todo

gh pr create --title "blackboxai/blackboxai-finalize-todo: Finalize upload instructions" --body "Automated by BLACKBOXAI: Updated TODO.md with complete GitHub upload and PR steps for FIR Case Tracking System. Merge to main to enable full push." --base main

echo PR created! Check https://github.com/gokulraju171/FIR-CASE-TRACKING-SYSTEM-.git/pulls
pause
