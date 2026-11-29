#!/usr/bin/env sh
# Build the site and publish dist/ to the gh-pages branch (GitHub Pages)
set -e
NAME=$(git config user.name)
EMAIL=$(git config user.email)
npm run build
cd dist
touch .nojekyll
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy portfolio"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -q -f https://github.com/Kcpawa/Kcpawa.github.io.git gh-pages
rm -rf .git
cd ..
echo "Deployed: https://kcpawa.github.io/"
