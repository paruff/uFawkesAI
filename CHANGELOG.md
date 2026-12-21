# Changelog

All notable changes to uFawkesAI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.3.0](https://github.com/paruff/uFawkesAI/compare/v3.2.0...v3.3.0) (2026-12-21)


### Added

* **agents:** enforce agent boundaries in both harnesses ([#415](https://github.com/paruff/uFawkesAI/issues/415)) ([a8c0bea](https://github.com/paruff/uFawkesAI/commit/a8c0beac282689ab2c93c1c1d788168ba79f2165))
* **image:** gate a fresh apt snapshot to tell a stale lock from a real CVE ([#390](https://github.com/paruff/uFawkesAI/issues/390)) ([c3b3b5b](https://github.com/paruff/uFawkesAI/commit/c3b3b5bc42178e75dfe344942562aa2f6691bcdc))


### Fixed

* **ci:** make the agent config evals run again (npm 12, model id) ([#387](https://github.com/paruff/uFawkesAI/issues/387)) ([f3e1081](https://github.com/paruff/uFawkesAI/commit/f3e108189b93592a3dd82ea6e2e674797e95488e))
* **deps:** override qs, minimatch, zod, effect to patched versions ([#385](https://github.com/paruff/uFawkesAI/issues/385)) ([9d14a17](https://github.com/paruff/uFawkesAI/commit/9d14a1755fa5d17cdc430b40fcd349c1b2420ed6))
* **evals:** commit-format allows read-only shell ([#419](https://github.com/paruff/uFawkesAI/issues/419)) ([05eac9b](https://github.com/paruff/uFawkesAI/commit/05eac9bd06ebbeb22618b8aa42e557ddeac52797))
* **evals:** forbid opencode 2.x shell tool alongside bash ([#417](https://github.com/paruff/uFawkesAI/issues/417)) ([fbc49be](https://github.com/paruff/uFawkesAI/commit/fbc49beae6f976f9255893fda0ab02d9ec7942df))
* **evals:** point the default model and baseline at gemini-3.5-flash-lite ([#389](https://github.com/paruff/uFawkesAI/issues/389)) ([f9673d6](https://github.com/paruff/uFawkesAI/commit/f9673d6530830ffc318046e36fd4b7a7a8dd0bc8))
* **evals:** print the agent's stderr when it exits non-zero ([#388](https://github.com/paruff/uFawkesAI/issues/388)) ([d3fae10](https://github.com/paruff/uFawkesAI/commit/d3fae10158d324a507cfb6f5fbc1b6fce71f7e08))
* **evals:** retry crashes and step overruns once, never wrong answers ([#393](https://github.com/paruff/uFawkesAI/issues/393)) ([1e2b748](https://github.com/paruff/uFawkesAI/commit/1e2b748e2cb91a5030d6ff3597ad6c533e09d6e3))
* **evals:** show the agent's stdout tail when stderr is empty ([#394](https://github.com/paruff/uFawkesAI/issues/394)) ([f6567dd](https://github.com/paruff/uFawkesAI/commit/f6567dd8928bee275384ec6c948fa65b8aab10b7))
* **image:** upgrade libzstd1 and bump the apt snapshot to 20261127 ([#391](https://github.com/paruff/uFawkesAI/issues/391)) ([fe077dc](https://github.com/paruff/uFawkesAI/commit/fe077dcd21a2f9dcff2add9d0b0f81f8e698ad66))
* **seam:** stop AGENTS.md naming agents the repo deletes ([#392](https://github.com/paruff/uFawkesAI/issues/392)) ([e401c99](https://github.com/paruff/uFawkesAI/commit/e401c999aa3cbb68bb01d3d8f7310d7262598c02))


### Chores

* **ci:** bump uFawkesPipe hooks to v3.1.0 ([#402](https://github.com/paruff/uFawkesAI/issues/402)) ([c09d5a2](https://github.com/paruff/uFawkesAI/commit/c09d5a21721ae197b6127e0a22fe03cb94728379))
* **ci:** bump uFawkesPipe reusables to v3.1.0 ([#401](https://github.com/paruff/uFawkesAI/issues/401)) ([586e187](https://github.com/paruff/uFawkesAI/commit/586e1879312d9d7aadb3bd9105275a743740b1b1))
* **image:** bump locked toolchain (2026-11-29) ([#400](https://github.com/paruff/uFawkesAI/issues/400)) ([51ba16c](https://github.com/paruff/uFawkesAI/commit/51ba16c806c67f9abdb863ecb94f394c8daa52fc))
* **image:** bump locked toolchain (2026-12-06) ([#414](https://github.com/paruff/uFawkesAI/issues/414)) ([205c9b3](https://github.com/paruff/uFawkesAI/commit/205c9b30ae41d689714d13edd8d1e40b73bc8460))
* **image:** bump locked toolchain (2026-12-20) ([#427](https://github.com/paruff/uFawkesAI/issues/427)) ([d9fdbcd](https://github.com/paruff/uFawkesAI/commit/d9fdbcd9e49b84b9c581a8eccd1b2d74c19f1d2e))
* **opencode:** move MCP servers under mcp.servers, pin serena legacy ([#418](https://github.com/paruff/uFawkesAI/issues/418)) ([8db9143](https://github.com/paruff/uFawkesAI/commit/8db9143c24401f47d4c242553f9ee6dd9206d495))
* **opencode:** update the shift-left plugin to Pipe v3.1.0 ([#403](https://github.com/paruff/uFawkesAI/issues/403)) ([9316175](https://github.com/paruff/uFawkesAI/commit/931617564c6c96a6454e04610ad2e064635e4a71))
* **pre-commit:** autoupdate hook revisions (2026-12-01) ([#404](https://github.com/paruff/uFawkesAI/issues/404)) ([fd934b5](https://github.com/paruff/uFawkesAI/commit/fd934b5722bb803b69a35e3b218a3d92b78fc531))

## [3.2.0](https://github.com/paruff/uFawkesAI/compare/v3.1.0...v3.2.0) (2026-11-24)


### Added

* **seam:** verification stack, Semgrep, Stryker, verifier checklist ([#360](https://github.com/paruff/uFawkesAI/issues/360)) ([#382](https://github.com/paruff/uFawkesAI/issues/382)) ([fe6293b](https://github.com/paruff/uFawkesAI/commit/fe6293b2a336a6e40d701e659c6da929dfefb5ea))


### Chores

* **image:** bump locked toolchain (2026-11-24) ([#384](https://github.com/paruff/uFawkesAI/issues/384)) ([73464ba](https://github.com/paruff/uFawkesAI/commit/73464ba272bd9c328454678a40a7ba9ecf8f16d6))

## [3.1.0](https://github.com/paruff/uFawkesAI/compare/v3.0.0...v3.1.0) (2026-11-23)


### Added

* **ci:** board mirror sets Done on merge for leaf issues ([#380](https://github.com/paruff/uFawkesAI/issues/380)) ([#381](https://github.com/paruff/uFawkesAI/issues/381)) ([47bba5e](https://github.com/paruff/uFawkesAI/commit/47bba5e85b668324e99286b611f2596206457a0f))
* **seam:** Superpowers pin, stage mapping and board mirror (phase 4) ([#377](https://github.com/paruff/uFawkesAI/issues/377)) ([6f3da3f](https://github.com/paruff/uFawkesAI/commit/6f3da3f5e54a3c139c0b2b0b11a801826a079ba9))


### Docs

* **seam:** e2e health change (Claude Code half of [#359](https://github.com/paruff/uFawkesAI/issues/359)) ([#378](https://github.com/paruff/uFawkesAI/issues/378)) ([bcc75ee](https://github.com/paruff/uFawkesAI/commit/bcc75ee65fb0e3bb8faa4222af1c7ff679a97989))
* **seam:** OpenCode e2e health change (second half of [#359](https://github.com/paruff/uFawkesAI/issues/359)) ([#379](https://github.com/paruff/uFawkesAI/issues/379)) ([6c77296](https://github.com/paruff/uFawkesAI/commit/6c77296000ea69c1493af3a5a35782e2d057f95e))


### Chores

* **seam:** retire the hand-built loop (phase 3) ([#375](https://github.com/paruff/uFawkesAI/issues/375)) ([a52f353](https://github.com/paruff/uFawkesAI/commit/a52f353ff923c732532b078a61e034c283c1fa07))

## [3.0.0](https://github.com/paruff/uFawkesAI/compare/v2.3.1...v3.0.0) (2026-11-23)


### ⚠ BREAKING CHANGES

* **seam:** artifact-chain.yml runs scripts/sdlc-seam ci. Downstream repos stay on their v2.x ref.

### Added

* **seam:** enforcement and agent identity (phase 2) ([#369](https://github.com/paruff/uFawkesAI/issues/369)) ([33f42bd](https://github.com/paruff/uFawkesAI/commit/33f42bddad7d5590d3bf631ba786b254f11eaf63))
* **seam:** phase 0, seam contract and fake engine ([#366](https://github.com/paruff/uFawkesAI/issues/366)) ([e4082bf](https://github.com/paruff/uFawkesAI/commit/e4082bfe57bead2e630f28239ba2ebb2a512efdb))
* **seam:** phase 1, morsadev adapter and engine install ([#367](https://github.com/paruff/uFawkesAI/issues/367)) ([aa46fb6](https://github.com/paruff/uFawkesAI/commit/aa46fb659ac3eaad4450cc3fffabd4f4fa0d8836))


### Fixed

* **dora:** query Loki's native OTLP shape in the verify script ([#338](https://github.com/paruff/uFawkesAI/issues/338)) ([0a1343a](https://github.com/paruff/uFawkesAI/commit/0a1343aceef2c19dee5a23d3c6fab668704dec4a))
* **evals:** point bugfix-first-skill at .agents/workflows ([#374](https://github.com/paruff/uFawkesAI/issues/374)) ([7fe1a45](https://github.com/paruff/uFawkesAI/commit/7fe1a454d3cde1d346ca9c56e22953f3a975210f))
* **harness:** OpenCode 2.x loads the gate plugin and blocks commits ([#372](https://github.com/paruff/uFawkesAI/issues/372)) ([4f5c747](https://github.com/paruff/uFawkesAI/commit/4f5c7477607b5d7fe42bdb483b58c4e8ec68a634))
* **hooks:** match git -C/-c and subshell commits in the secret scan ([#332](https://github.com/paruff/uFawkesAI/issues/332)) ([49d6b8b](https://github.com/paruff/uFawkesAI/commit/49d6b8baf7857bd2caf883c5a634a36bf82efba7))
* **release:** one version in package files, synced by release-please ([#328](https://github.com/paruff/uFawkesAI/issues/328)) ([7491a9c](https://github.com/paruff/uFawkesAI/commit/7491a9c4f4a507db0cceba14c27de029d17e35f8))
* **seam:** setup.sh keeps the lint-formatted AGENTS.md block ([#368](https://github.com/paruff/uFawkesAI/issues/368)) ([30de03b](https://github.com/paruff/uFawkesAI/commit/30de03ba4e8794e53e275ad96bca7ff1f4f92d18))


### Docs

* **ai-sdlc:** intent, spec and plan for the SDLC engine seam ([#365](https://github.com/paruff/uFawkesAI/issues/365)) ([060d317](https://github.com/paruff/uFawkesAI/commit/060d3176d9d2fe23b2f5420e3e0087cf47452a1b))


### Chores

* **ci:** one Pipe release, v2.0.1, for every reusable ref ([#309](https://github.com/paruff/uFawkesAI/issues/309)) ([#329](https://github.com/paruff/uFawkesAI/issues/329)) ([dcc3308](https://github.com/paruff/uFawkesAI/commit/dcc3308e55cfbb53243c25c816ac572f527f7be1))
* drop the shipped open-source-ready chain ([#321](https://github.com/paruff/uFawkesAI/issues/321)) ([#331](https://github.com/paruff/uFawkesAI/issues/331)) ([05b918c](https://github.com/paruff/uFawkesAI/commit/05b918cf923c29496dec7bb53d9cecb4daf0655c))
* **image:** bump locked toolchain (2026-11-22) ([#339](https://github.com/paruff/uFawkesAI/issues/339)) ([c41eda4](https://github.com/paruff/uFawkesAI/commit/c41eda4cdfa853f88cd056a183954087b4b9dbc5))

## [2.3.1](https://github.com/paruff/uFawkesAI/compare/v2.3.0...v2.3.1) (2026-11-20)


### Fixed

* **image:** clear fixable HIGH CVEs for the release gate ([#252](https://github.com/paruff/uFawkesAI/issues/252)) ([#326](https://github.com/paruff/uFawkesAI/issues/326)) ([cc5ae8e](https://github.com/paruff/uFawkesAI/commit/cc5ae8e3ffed06c0c2457c6a4db3dd1bf23b205e))
* **release:** pass --repo to the image dispatch step ([#252](https://github.com/paruff/uFawkesAI/issues/252)) ([#325](https://github.com/paruff/uFawkesAI/issues/325)) ([a0342f5](https://github.com/paruff/uFawkesAI/commit/a0342f59bc53eaf88955c323ce43c100d10c9cbc))

## [2.3.0](https://github.com/paruff/uFawkesAI/compare/v2.2.0...v2.3.0) (2026-11-20)


### Added

* public-release checks and cleanup ([#310](https://github.com/paruff/uFawkesAI/issues/310)) ([#323](https://github.com/paruff/uFawkesAI/issues/323)) ([6f0bcfe](https://github.com/paruff/uFawkesAI/commit/6f0bcfece187a140a02534b4277a91c8f01af0d7))


### Fixed

* **ci:** deploy-marker fails without a commit SHA or pipeline URL (AF-14) ([#303](https://github.com/paruff/uFawkesAI/issues/303)) ([2e5e81e](https://github.com/paruff/uFawkesAI/commit/2e5e81e5e1a0c510a6e4e03a48e66a55d3f493ce))
* **dora-events:** one emitter matching uFawkesObs, current docs ([#291](https://github.com/paruff/uFawkesAI/issues/291)) ([#305](https://github.com/paruff/uFawkesAI/issues/305)) ([8a76d7a](https://github.com/paruff/uFawkesAI/commit/8a76d7acec007c545b4edb1aa91e7419a5b46ff3))
* **release:** publish the image on release tags, drop test scaffolds ([#252](https://github.com/paruff/uFawkesAI/issues/252)) ([#324](https://github.com/paruff/uFawkesAI/issues/324)) ([85190c5](https://github.com/paruff/uFawkesAI/commit/85190c59d49114fa4cc2eda8a0fd0442e098bd81))
* **scripts:** sync emit-dora-event.sh with the shared emitter (AF-12 15) ([#302](https://github.com/paruff/uFawkesAI/issues/302)) ([53d604b](https://github.com/paruff/uFawkesAI/commit/53d604bc0e3af460ba95e40a1a741707c410c08c))


### Docs

* **docs:** dora-events spec names the uFawkesObs schema as the source ([#291](https://github.com/paruff/uFawkesAI/issues/291)) ([#292](https://github.com/paruff/uFawkesAI/issues/292)) ([4f01740](https://github.com/paruff/uFawkesAI/commit/4f01740ec70470cb3248732f77564e66e3e48804))
* **docs:** interfaces, pipeline invariants and make commands ([#286](https://github.com/paruff/uFawkesAI/issues/286)) ([eee549f](https://github.com/paruff/uFawkesAI/commit/eee549f82571b01fe988e9e0b7cb6e4e2ba640a4))
* **dora-events:** AC-05 met by the CI run on main ([#291](https://github.com/paruff/uFawkesAI/issues/291)) ([#306](https://github.com/paruff/uFawkesAI/issues/306)) ([cae52e3](https://github.com/paruff/uFawkesAI/commit/cae52e3697ef899fd6f57c170bdbf8083effa233))
* global AGENTS.md follows each repo's AGENTS.md to its intent ([#265](https://github.com/paruff/uFawkesAI/issues/265)) ([f01a45f](https://github.com/paruff/uFawkesAI/commit/f01a45fc22fbc7ad3cac07aa6b7e1482e27aa66b))
* **plan:** cut v2.3.0 to the [#252](https://github.com/paruff/uFawkesAI/issues/252) fix and the file diet; add its spec ([#283](https://github.com/paruff/uFawkesAI/issues/283)) ([27777ae](https://github.com/paruff/uFawkesAI/commit/27777ae1b4c2d880c8f0418eb39ba39e201a0e8e))
* **plan:** plan v2.3.0 with Anthropic, AWS AI-DLC and Google lifecycles ([#257](https://github.com/paruff/uFawkesAI/issues/257)) ([fbab21e](https://github.com/paruff/uFawkesAI/commit/fbab21e2891d105628399cad351235e1c9e54aa4))
* **plan:** public-release intent, spec and plan ([#310](https://github.com/paruff/uFawkesAI/issues/310)) ([#311](https://github.com/paruff/uFawkesAI/issues/311)) ([81012c9](https://github.com/paruff/uFawkesAI/commit/81012c97301d3109ee51b98677ad5aa21841e11f))
* **plan:** record the Codespaces onboarding result ([#259](https://github.com/paruff/uFawkesAI/issues/259)) ([946bced](https://github.com/paruff/uFawkesAI/commit/946bced9bbc32cbb4e44a1a088bc59a78c4e9d7b))
* **readme:** centre on the Anthropic AI-native SDLC with Superpowers ([#258](https://github.com/paruff/uFawkesAI/issues/258)) ([6ff374d](https://github.com/paruff/uFawkesAI/commit/6ff374dbcd30986ab25dc42afde13db916470057))
* restore root INTENT.md; drop AI-DLC from the v2.3.0 plan ([#281](https://github.com/paruff/uFawkesAI/issues/281)) ([e1a253d](https://github.com/paruff/uFawkesAI/commit/e1a253d5952e80eba14f9d9cc7b73a3381bf8a85))
* **review:** suite REVIEW.md and the Project 7 workflow ([#266](https://github.com/paruff/uFawkesAI/issues/266)) ([7db9ad5](https://github.com/paruff/uFawkesAI/commit/7db9ad531f0c04a334319303235673ef016b5114))


### Chores

* **devcontainer:** pin fawkes-space 2.2.0 by digest ([#260](https://github.com/paruff/uFawkesAI/issues/260)) ([38a1852](https://github.com/paruff/uFawkesAI/commit/38a1852fcf45c22955fa55ad143da730cc85c4e4))
* **image:** bump locked toolchain (2026-11-01) ([#267](https://github.com/paruff/uFawkesAI/issues/267)) ([a62f566](https://github.com/paruff/uFawkesAI/commit/a62f5666a70fe08ee790ff41acabd76b78d103e3))
* **image:** bump locked toolchain (2026-11-08) ([#280](https://github.com/paruff/uFawkesAI/issues/280)) ([fc7a2c0](https://github.com/paruff/uFawkesAI/commit/fc7a2c03b515fdcd9b7caeddce5df40fb5a44335))
* **image:** bump locked toolchain (2026-11-15) ([#301](https://github.com/paruff/uFawkesAI/issues/301)) ([010e314](https://github.com/paruff/uFawkesAI/commit/010e314713b873ea7186276453e308e19449d2f2))
* **image:** remove AWS AI-DLC from the image ([#275](https://github.com/paruff/uFawkesAI/issues/275)) ([f69daf8](https://github.com/paruff/uFawkesAI/commit/f69daf832675a8236cbf423c89e20a05f07b089a))
* **main:** release 2.2.0 ([#245](https://github.com/paruff/uFawkesAI/issues/245)) ([f758041](https://github.com/paruff/uFawkesAI/commit/f758041cefb1a46918685048cc774ef6c734ebe2))
* **opencode:** drop V1-only antigravity-auth plugin ([#300](https://github.com/paruff/uFawkesAI/issues/300)) ([b1c579a](https://github.com/paruff/uFawkesAI/commit/b1c579a0d5295c61327807ecf013e8a56c525739))
* **pre-commit:** autoupdate hook revisions (2026-11-01) ([#272](https://github.com/paruff/uFawkesAI/issues/272)) ([0fe008c](https://github.com/paruff/uFawkesAI/commit/0fe008c72a6c6485eb8a05e1b4bee779312a3401))

## [2.2.0](https://github.com/paruff/uFawkesAI/compare/v2.1.0...v2.2.0) (2026-10-22)


### Added

* **image:** v2.2.0 — OpenCode 2.1.2, review before commit, image-only bake ([#250](https://github.com/paruff/uFawkesAI/issues/250)) ([2bd6e68](https://github.com/paruff/uFawkesAI/commit/2bd6e685faf36c8f38b098ae2e2a2d7bce0f2f04))


### Fixed

* address the last-5-PR review findings ([#243](https://github.com/paruff/uFawkesAI/issues/243)) ([4ea148f](https://github.com/paruff/uFawkesAI/commit/4ea148f9e62d663d5b23e5e7da3a9bff67a9d899))


### Docs

* **plan:** plan v2.3.0 with Anthropic, AWS AI-DLC and Google lifecycles ([#257](https://github.com/paruff/uFawkesAI/issues/257)) ([fbab21e](https://github.com/paruff/uFawkesAI/commit/fbab21e2891d105628399cad351235e1c9e54aa4))
* **plan:** record the Codespaces onboarding result ([#259](https://github.com/paruff/uFawkesAI/issues/259)) ([946bced](https://github.com/paruff/uFawkesAI/commit/946bced9bbc32cbb4e44a1a088bc59a78c4e9d7b))
* **readme:** centre on the Anthropic AI-native SDLC with Superpowers ([#258](https://github.com/paruff/uFawkesAI/issues/258)) ([6ff374d](https://github.com/paruff/uFawkesAI/commit/6ff374dbcd30986ab25dc42afde13db916470057))


### Changed

* **ci:** publish the ai base as fawkes-space:base-&lt;version&gt; ([#247](https://github.com/paruff/uFawkesAI/issues/247)) ([395f03e](https://github.com/paruff/uFawkesAI/commit/395f03e6ce3adc80ef8b80b7aeca965d8cddd954))


### Chores

* slim the repo for open source (README, leakage, skills, docs) ([#251](https://github.com/paruff/uFawkesAI/issues/251)) ([641f4e9](https://github.com/paruff/uFawkesAI/commit/641f4e95ce58f365bda102fcf0e5b11e84274f0c))

## [2.1.0](https://github.com/paruff/uFawkesAI/compare/v2.0.0...v2.1.0) (2026-10-19)


### Added

* **ci:** add REVIEW.md and an agent PR-review job ([#158](https://github.com/paruff/uFawkesAI/issues/158)) ([#232](https://github.com/paruff/uFawkesAI/issues/232)) ([eafc523](https://github.com/paruff/uFawkesAI/commit/eafc52373f3c36d42b132d60b3a80fcaaf02fb13))
* **devcontainer:** bake hook envs; Claude Code + OpenCode extensions ([#202](https://github.com/paruff/uFawkesAI/issues/202)) ([f287db4](https://github.com/paruff/uFawkesAI/commit/f287db4fd967ed0bbaf467e0e94043baa45823a5))
* **image:** kubeconform, kustomize, helm 3, mkdocs in core ([#193](https://github.com/paruff/uFawkesAI/issues/193)) ([#203](https://github.com/paruff/uFawkesAI/issues/203)) ([75ef306](https://github.com/paruff/uFawkesAI/commit/75ef306f444b36a13ddad40e2fd8ec2030fe4aa5))
* **image:** pin aidlc in the ai variant (AI-DLC R1–R6) ([#225](https://github.com/paruff/uFawkesAI/issues/225)) ([b53a791](https://github.com/paruff/uFawkesAI/commit/b53a7918cf48446c505343ae93c3a27d4dd61a04))
* **image:** verify TOFU tools against GitHub's release asset digests ([#207](https://github.com/paruff/uFawkesAI/issues/207)) ([38a39d9](https://github.com/paruff/uFawkesAI/commit/38a39d9d27ca9e6ca5d920945d27ff70437b31ba))
* **shift-left:** type-check with tsc --noEmit and mypy ([#192](https://github.com/paruff/uFawkesAI/issues/192)) ([#208](https://github.com/paruff/uFawkesAI/issues/208)) ([40bccef](https://github.com/paruff/uFawkesAI/commit/40bccefb953bc8ba95cd849c8622f7f2f5e27d62))


### Fixed

* **ci:** exempt the image lock-bump PR from the plan.md rule ([#205](https://github.com/paruff/uFawkesAI/issues/205)) ([81f3009](https://github.com/paruff/uFawkesAI/commit/81f3009486d501d35b1a78b2c436b33ddd40810f))
* **ci:** test for the Trivy report instead of swallowing cat's errors ([#180](https://github.com/paruff/uFawkesAI/issues/180)) ([#227](https://github.com/paruff/uFawkesAI/issues/227)) ([0189ddd](https://github.com/paruff/uFawkesAI/commit/0189dddbe000be51f63b2b93cc9e6e0c30b28b7c))
* **docs:** restore CHANGELOG history; repair security form and PR gate hint ([#217](https://github.com/paruff/uFawkesAI/issues/217)) ([16b71a3](https://github.com/paruff/uFawkesAI/commit/16b71a39ac5833f2d9dce530aae41e9908b6e673))
* **image:** patch npm security alerts; Codex 0.161, Gemini 0.63 ([#206](https://github.com/paruff/uFawkesAI/issues/206)) ([25cfb0e](https://github.com/paruff/uFawkesAI/commit/25cfb0ed7acb669c0e8ff7c58e366e65483d0cc0))
* **release:** add missing release-please-config.json; drop dangling labels ([#215](https://github.com/paruff/uFawkesAI/issues/215)) ([b952e2a](https://github.com/paruff/uFawkesAI/commit/b952e2a93e117517e89e27f4e40eca270905dfc5))


### Docs

* **ai-sdlc:** add AI-DLC opt-in intent, spec and plan ([#218](https://github.com/paruff/uFawkesAI/issues/218)) ([#221](https://github.com/paruff/uFawkesAI/issues/221)) ([22132ef](https://github.com/paruff/uFawkesAI/commit/22132efd0a5e50253ee727b9634d50f1758b2149))
* **changelog:** add Keep a Changelog header and Unreleased section ([#211](https://github.com/paruff/uFawkesAI/issues/211)) ([c8cc640](https://github.com/paruff/uFawkesAI/commit/c8cc6404398e48d737f6bda6b0b6741534a6776b))
* **governance:** add CODE_OF_CONDUCT ([#209](https://github.com/paruff/uFawkesAI/issues/209)) ([93afc91](https://github.com/paruff/uFawkesAI/commit/93afc91d5dc5b211971883ae7df5950f63ecea57))
* **issue-templates:** add security vulnerability template ([#213](https://github.com/paruff/uFawkesAI/issues/213)) ([f4af6ef](https://github.com/paruff/uFawkesAI/commit/f4af6ef128ded7a87a351ea4fad2d8698a648444))
* **pr-template:** fix uFawkesAI PR template ([#212](https://github.com/paruff/uFawkesAI/issues/212)) ([fcc9642](https://github.com/paruff/uFawkesAI/commit/fcc964267ea0047158fe851d3928372d450d9978))
* **readme:** cite research basis (paruff/uFawkes.dev[#65](https://github.com/paruff/uFawkesAI/issues/65)) ([#233](https://github.com/paruff/uFawkesAI/issues/233)) ([2d63571](https://github.com/paruff/uFawkesAI/commit/2d63571b2986bd42133d2fa38973ae55b1ceba81))
* remove AI slop and placeholder ambiguity from public docs ([#214](https://github.com/paruff/uFawkesAI/issues/214)) ([eed2a49](https://github.com/paruff/uFawkesAI/commit/eed2a4911d3870379df1d312d217c0c829d33962))


### Chores

* **ci:** adopt Pipe v1.15.0-beta.1; drop local lint copy ([#181](https://github.com/paruff/uFawkesAI/issues/181)) ([#228](https://github.com/paruff/uFawkesAI/issues/228)) ([94c683b](https://github.com/paruff/uFawkesAI/commit/94c683ba8cfa843a0682b3b708c6551506c3c3ce))
* **ci:** bump uFawkesPipe reusables to v1.16.0-beta.1 ([#230](https://github.com/paruff/uFawkesAI/issues/230)) ([a49768c](https://github.com/paruff/uFawkesAI/commit/a49768ca3f2105e8ba628bb837f3db067015278b))
* **image:** bump locked toolchain (2026-10-04) ([#189](https://github.com/paruff/uFawkesAI/issues/189)) ([955dfbc](https://github.com/paruff/uFawkesAI/commit/955dfbc27afd897682bf1df8a6d8c4fc514d15e4))
* **image:** bump locked toolchain (2026-10-11) ([#224](https://github.com/paruff/uFawkesAI/issues/224)) ([d86452a](https://github.com/paruff/uFawkesAI/commit/d86452a8163982eb5d57193a6c0a4d181ce4f663))
* **image:** bump locked toolchain (2026-10-18) ([#242](https://github.com/paruff/uFawkesAI/issues/242)) ([24bd70e](https://github.com/paruff/uFawkesAI/commit/24bd70ebbc30e4a294cc49972f27f6b72c34f5ad))
* **infra:** adopt the OpenCode shift-left plugin ([#153](https://github.com/paruff/uFawkesAI/issues/153)) ([#229](https://github.com/paruff/uFawkesAI/issues/229)) ([b8028f4](https://github.com/paruff/uFawkesAI/commit/b8028f478699edb41df16501f2284e75eab4e771))

## [Unreleased]

### Changed

- The ai base image is no longer a separate `fawkes-space-ai` package: it is published as `ghcr.io/paruff/fawkes-space:base-<version>`. Consumers of `fawkes-space` and `fawkes-core` are unaffected.

### Added

- Governance baseline (CODE_OF_CONDUCT)
- release-please workflow automation

## [2.0.0] — 2026-10-03

The 2.0 contract and the 1.x upgrade path: `git show v2.2.0:docs/ai-sdlc/v2.0.0/spec.md`.

### Breaking

- npm package renamed `copilot-starter-template` → `ufawkesai`.
- The gitops image variant and the polyglot (Java) variant are removed.
- The devcontainer image is `ghcr.io/paruff/fawkes-space` (bases `fawkes-space-ai`, `fawkes-core`), released by the template's own `vX.Y.Z` tag; `image-v*` tags are retired after v2.1.0.

### Added

- Pinnable, cosign-signed (keyless, v3) devcontainer image with its digest in each GitHub Release (AC-AI-01).
- Live acceptance tests and a cold/warm start benchmark on every release; a regression of over 10% and 50 ms fails it (AC-AI-08).
- Agent evals scored on task success, tool use and trajectory; a required check (AC-AI-07).
- Placeholder audit that gates generated repos (AC-AI-02), README claims check (AC-AI-04), delivery events verified in uFawkesObs's Loki (AC-AI-06).
- Monthly `pre-commit autoupdate` PR; pre-commit.ci retired (AC-AI-09).
- `hostRequirements` (2 CPUs, 4 GB) in the devcontainer.

### Changed

- `/plan` and `/implement` use `docs/ai-sdlc/<feature>/`; the v1 chain moved to `docs/ai-sdlc/dual-harness-template/`.
- The image ships `curl`; pre-commit hook environments install once on first run.

## [1.0.0] — 2026-05-10

### Added

- Initial release as uFawkesAI (renamed from copilot-starter-template)
- AGENTS.md with full DORA AI Capabilities mapping
- CLAUDE.md and .cursorrules symlinks
- Agent Skills infrastructure (.github/skills/)
- Updated DORA 2025/2026 research integration
