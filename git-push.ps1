# Run this script from the project folder after Git is installed and in PATH
# Or run the commands below manually in Git Bash / terminal

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

# Initialize repo if needed
if (-not (Test-Path .git)) {
    git init
}

# Set remote (add or update)
git remote remove origin 2>$null
git remote add origin https://github.com/tanmay-dwivedi1999/Tanmay-Portfolio.git

# Stage all files
git add .

# Commit (adjust message if you like)
git commit -m "Initial commit: portfolio project"

# Push to main (creates main branch if needed)
git branch -M main
git push -u origin main

Write-Host "Done. Code pushed to https://github.com/tanmay-dwivedi1999/Tanmay-Portfolio.git"
