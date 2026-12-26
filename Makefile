.PHONY: help check-node install dev check build preview clean

help:
	@printf '%s\n' \
	  'install  Install locked npm dependencies' \
	  'dev      Start the development server (shows drafts)' \
	  'check    Check the code for errors' \
	  'build    Check the code and build the site into dist/' \
	  'preview  Preview the built site' \
	  'clean    Remove generated build files'

check-node:
	@node -e 'const need = require("fs").readFileSync(".nvmrc", "utf8").trim(); if (process.versions.node.localeCompare(need, undefined, { numeric: true }) < 0) { console.error(`Node.js $${need} or newer is required (found $${process.versions.node}). Run: nvm install $${need} && nvm use $${need}`); process.exit(1); }'

install: check-node
	npm ci

dev: check-node
	npm run dev

check: check-node
	npm run check

build: check-node
	npm run build

preview: check-node
	npm run preview

clean:
	rm -rf dist .astro
