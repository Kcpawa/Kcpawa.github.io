#!/usr/bin/env sh
# Build and publish dist/ to the gh-pages branch
set -e
npm run build
cd dist
touch .nojekyll
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy portfolio"
git -c credential.helper= -c credential.helper="!gh auth git-credential" push -f https://github.com/Kcpawa/Kcpawa.github.io.git gh-pages
cd ..
rm -rf dist/.git
