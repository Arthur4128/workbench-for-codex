# Working in this repository

- `npm install`, then `npm test`. Everything must pass.
- Plain Node.js modules, no build step. The installer and hooks have no dependencies.
- `commands/` and `skills/` are installed to the same place, so names cannot repeat.
- Code inside a skill is executed by the tests. Change both together.
- The numbers in `README.md`, the translation, `assets/hero.svg` and `CATALOGUE.md` must agree with the folders.
- Tests use temporary folders. Never run the installer on the real home folder to try something.
- Simple English, short sentences, no promises without proof.
