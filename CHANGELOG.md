# Changelog

## [3.2.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.2.0...3.2.1) (2026-12-18)


### Bug Fixes

* **markdown:** support CRLF line endings when parsing code blocks ([70f75df](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/70f75dfc139fef72c2e85bba715681ba5ebded1f))
* **theme:** keep sheet color scheme after restart ([fe532fd](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/fe532fd782954d3bb44baa96976caee65476bc2d))
* **theme:** keep user's sheet color scheme after restart ([2ba321e](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/2ba321e5333247a507acc4f75213c9d42ee3e8bc))

# [3.2.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.7...3.2.0) (2026-11-25)

## [3.1.7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.6...3.1.7) (2026-11-25)


### Bug Fixes

* **image-preview:** scroll long images in gallery preview ([f29a5dd](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/f29a5ddcb9e9c1c05af3de13687bd114b855203f))


### Features

* **auth:** 设备数量达到上限时给出专门提示 ([3438b24](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/3438b242087f41f6920355f41a85194a23590829))
* **auth:** 设置页支持查看并移除已激活设备 ([e88f740](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/e88f7404fa4e391993f31d9f1cc2b349829b6093))
* **authorization:** 设备注册时间键纳入应用级存储 ([80a2593](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/80a2593ebead62c688af1603d827a0154e897fc2))
* **auth:** persist device id and license in app-level storage ([853d31d](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/853d31d9d30b1397a647612b74599ee11bcd70fe))
* **auth:** persist reissued license code into settings ([bdd316f](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/bdd316f773e5496c8380ab254ad5c514b3758f99))
* **i18n:** enable Japanese locale for the Univer UI ([4ab99fb](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/4ab99fb4e763eda68ab2b3804cb56878d073e72c))
* **i18n:** translate plugin UI strings into Japanese ([a21a5cc](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/a21a5cc2833dff7e0115f40d3c32e85106cac04a))
* **setting:** 设备列表按名称型号展示并去重 ([0283b87](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/0283b87e5be7b6c2620bde5161f1d133c0a70250))

## [3.1.6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.5...3.1.6) (2026-11-12)

## [3.1.5](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.4...3.1.5) (2026-11-12)

## [3.1.4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.3...3.1.4) (2026-11-12)

## [3.1.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.2...3.1.3) (2026-10-27)

## [3.1.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.1...3.1.2) (2026-10-27)

## [3.1.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.1.0...3.1.1) (2026-10-27)

# [3.1.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/3.0.4...3.1.0) (2026-10-20)


### Bug Fixes

* **build:** strip the self-update markers in generateBundle, not renderChunk ([977bccd](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/977bccd52f5295e17758de65bad23a6fbff44d00))
* **deps:** refresh the standalone lockfile and patches for Univer 1.1.0 ([a74f516](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/a74f516264d3a92a864bda1af85d3911d4321be1))
* **embed:** prune drawings that fall outside the cropped sheet range ([0d9d6c1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/0d9d6c1a17e750d240965b3614d79b509c5fdee3))


### Features

* **embed:** compute uncached cell formulas live and inline single-cell embeds ([d6ff638](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d6ff638a913a1a9aedb8c8055500b7cd90f99bbd))

## [3.0.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/3.0.3...3.0.4) (2026-10-16)


### Bug Fixes

* **build:** drop the output filename literal the review scanner reads as self-update ([a9e7c6e](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/a9e7c6eac7445baa89baaf6f983a9c48fa26e58f))

## [3.0.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/3.0.2...3.0.3) (2026-10-15)


### Bug Fixes

* **deps:** declare the pnpm version the review scanner should install with ([d7e83bd](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/d7e83bd7a0c4fd804069c4dc3d470ad9a517740c))
* **settings:** remove the display() override the review scanner flags ([3a0a3e7](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/3a0a3e7343341d20b8b2a7d9312b9f2e21b5148c))

## [3.0.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/3.0.1...3.0.2) (2026-10-14)

## [3.0.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/3.0.0...3.0.1) (2026-10-14)


### Bug Fixes

* **build:** keep the out-of-tree manifest copies from failing the build ([24013b2](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/24013b22f9b82d6fa5e945cc4fcec4aadf9883b5))
* **build:** make this package install and build outside the monorepo ([a0fe31a](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/a0fe31acd24954812ffb42cf74f8053e7a8f909b))
* **font:** stop freezing the default font on first open ([365381d](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/365381d823e04e4d8ab77c1cb811171068ec84d7))
* **manifest:** require Obsidian 1.13.0 instead of 1.5.11 ([cdd6d9f](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/cdd6d9fed32a2cb7802b689cd376795e1f1a6cda))

# [3.0.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.13.2...3.0.0) (2026-10-10)


### Bug Fixes

* **settings:** include custom fonts in default font dropdown ([d3baa14](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d3baa14e5a8bff9b3d064691989dfd950cd1b368))


### Features

* adapt to Univer 1.0.3 with worksheet-level default font and locale updates ([174f3a7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/174f3a7912aa2e65194a58b2e28f97ca65c6eaa8))

## [2.13.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.13.1...2.13.2) (2026-09-02)


### Bug Fixes

* pause rendering for hidden sheet views ([a566cff](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/a566cff8e6e0e8ce429bec547ac5f245a3a6bc44))

## [2.13.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.13.0...2.13.1) (2026-09-01)


### Bug Fixes

* **types:** replace explicit any with precise Univer cell types ([7837a78](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/7837a78ff4796dfba0c92344eca34c748a5fda29))


### Features

* **settings:** declarative settings API and review fixes ([8a43a68](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/8a43a68066ef4780693e8e0c49f931dfe9f65827))

# [2.13.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.15...2.13.0) (2026-08-27)


### Bug Fixes

* **outgoing-links:** rebuild links from workbook after edit ([d2d01b4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d2d01b4e6962a57f883c90265016c411081ea93e))


### Features

* **images:** store image refs in ### images block and sync renames ([5e799a9](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/5e799a981a261b1b20bf568fda5167e01901cc80))

## [2.12.15](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.14...2.12.15) (2026-08-17)

## [2.12.14](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.13...2.12.14) (2026-08-03)


### Bug Fixes

* make parentEl optional in resolveEmbedHeight to satisfy strict TS ([f9a4892](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/f9a4892718847accc215aee10bf31dedf13bcae7))
* settings controls missing on Obsidian 1.13+ ([6b73be6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/6b73be642ce0d62e33f6c6c64b89fc9d0b0de573))


### Features

* add adaptive/custom dropdown to sheet height setting ([c70a26a](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/c70a26af953e52c41dd0162d016a0d4c3ca26d72))
* add i18n keys for sheet height mode ([49ce8fb](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/49ce8fbc6ed7101b56d9eed4f69da5b08aa4030e))
* add sheetHeightMode setting for adaptive/custom embed height ([51d6465](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/51d64657495cda06054cc43cba9936a300801df9))
* apply sheet height mode to html embeds ([657e739](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/657e7399bbefde56720f42ff5ba3bc7f871bffdb))
* apply sheetHeightMode when rendering embedded sheets ([b2cf349](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b2cf34912878a815e27bffb9f1ba6d3d2b4e06f5))

## [2.12.13](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.12...2.12.13) (2026-07-28)


### Bug Fixes

* add patch for @univerjs/sheets-table to persist table theme after reload ([e67b89b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/e67b89b8d5923460d802b6d7971e876c0c350aa8)), closes [#143](https://gitee.com/ljcoder2015/obsidian-sheet-plus/issues/143)
* replace console.log in log function with no-op to comply with no-console rule ([51c106b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/51c106be507d1b52a67edb5cf2eb1d39fc957b80))
* resolve ESLint and TypeScript warnings, adopt Obsidian best practices ([dbaa2b8](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/dbaa2b8251d5e29fe12ae636b42091de0781bb0b))

## [2.12.12](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.11...2.12.12) (2026-07-27)

## [2.12.11](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.10...2.12.11) (2026-07-22)


### Bug Fixes

* monkey-patch CanvasColorService.getRenderColor to handle illegal color errors in dark mode ([176185a](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/176185a17fe8e1bd89d39db59660ee3d2becd9d4)), closes [#000000](https://gitee.com/ljcoder2015/obsidian-sheet-plus/issues/000000)

## [2.12.10](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.8...2.12.10) (2026-07-22)


### Bug Fixes

* remove inline eslint-disable comments not allowed by @antfu/eslint-config ([0203621](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/0203621dbcd97b6bc51c369e61afb1de30846583))

## [2.12.8](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.7...2.12.8) (2026-07-21)

## [2.12.7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.6...2.12.7) (2026-07-15)

## [2.12.6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.5...2.12.6) (2026-07-15)


### Bug Fixes

* dynamic <script> element creations ([1d5b929](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/1d5b9290960865b82f626800f8d4f2095f88d9ac))

## [2.12.5](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.5-alpha...2.12.5) (2026-07-15)


### Bug Fixes

* Adapt for Obsidian Modal Windows by Replacing Global document with activeDocument ([f03fac5](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/f03fac548a852ec3c150f04620b82acf19089114))
* Promise returned in function argument where a void return was expected ([04d77e7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/04d77e73af1ce883c9f826794f50e136263b1215))
* Refine Empty Data Validation and Add Canvas Height Auto-Adaptation Logic ([ac45b9c](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/ac45b9c40f11e03353102605fe72615724c4c6ca))

## [2.12.5-alpha](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.4...2.12.5-alpha) (2026-07-14)

## [2.12.4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.3...2.12.4) (2026-07-09)


### Bug Fixes

* fix risks ([d99719e](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d99719e3fbf6cda83f8a73a1b3187d9e3cf79bd4))
* Resolve code scanning problems ([0eb45e0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/0eb45e01620870b82f7944fe02077517015f1c8f))

## [2.12.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.1...2.12.3) (2026-07-06)


### Features

* Export with mobile adaptation ([dd6111b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/dd6111b78127635f16a6c664224027063adc020a))
* update univer to version 0.25.0 ([48747c4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/48747c45b69355835e6be8dd3e24c100f2410de1))

## [2.12.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.1...2.12.2) (2026-07-06)


### Features

* update univer to version 0.25.0 ([48747c4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/48747c45b69355835e6be8dd3e24c100f2410de1))

## [2.12.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.12.0...2.12.1) (2026-06-29)


### Features

* add file location mode setting and optimize file path resolution ([1ba4dc1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/1ba4dc1031e5e842660a8cc8442102954aa3534a))

# [2.12.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.8...2.12.0) (2026-06-24)


### Features

* Insert images from within the Obsidian vault, supporting batch insertion of multiple images ([8bd6ef3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/8bd6ef37ba208557f175b685d7ffaba9db6269b4))

## [2.11.8](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.7...2.11.8) (2026-06-23)


### Bug Fixes

* Fix occasional styling issues with elements visible within inactive Ant Tab panels. ([450e868](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/450e868e9037fd1f06f5be20eb0fd52eebd45190))

## [2.11.7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.6...2.11.7) (2026-06-23)


### Bug Fixes

* Optimize font loading logic and fix inactive tab styling issues ([fcc7d1c](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/fcc7d1c2fd9f64f798bdf16602026fcd1bebb9fe))

## [2.11.6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.5...2.11.6) (2026-06-03)


### Bug Fixes

* fix dynamic <script> element creations ([b9eb579](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b9eb579cda7131a9c4f7f6f7b19e087be282da8f))

## [2.11.5](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.4...2.11.5) (2026-06-01)

## [2.11.4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.3...2.11.4) (2026-05-29)


### Bug Fixes

* Fix the bug where embedding the second table in the embedded table settings still displays the first table. Also fix several issues found during the plugin review. ([93168a0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/93168a0a3a1e33f09884a768cb144749e94a921a))

## [2.11.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.2...2.11.3) (2026-05-29)


### Bug Fixes

* save bug ([48b4e96](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/48b4e966891953b7036e27bd1f209f4426de857f))

## [2.11.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.1...2.11.2) (2026-05-27)


### Features

* remove uniscript ([b45bd58](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b45bd589ba547797885034a9a4b2c7824a8c816e))

## [2.11.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.11.0...2.11.1) (2026-05-20)

# [2.11.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.10.0...2.11.0) (2026-05-12)


### Features

* dashboard ([ad78c08](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/ad78c08b04008d187251ecdd2f4e7b5bf42cdd3a))
* update readme ([6631b3e](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/6631b3e0e47aa9cdfda3adfb71401cdb24d0a268))
* update readme ([d94e573](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d94e57324193fcbc22a2949b316c6a4d9238219f))

# [2.10.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.9.0...2.10.0) (2026-04-23)


### Features

* calendar 默认值 ([0dbd884](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/0dbd884acd21b78c15f6ad737611130243c7bafa))
* style ([61fb11a](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/61fb11a62f4e399dbb3e4057bdb683f0b1e93fdd))
* univer dispose ([024b4d7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/024b4d774a9de804f7523daa4d47df656ee81502))

# [2.9.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.9...2.9.0) (2026-04-10)


### Features

* **import-export:** import csv and export csv ([bbaec4c](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/bbaec4c45081a14677a3fce4e477749db4840cd5))

## [2.8.10](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.9...2.8.10) (2026-04-10)

### Features

- **import-export:** import csv and export csv ([bbaec4c](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/bbaec4c45081a14677a3fce4e477749db4840cd5))

## [2.8.9](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.8...2.8.9) (2026-03-30)

## [2.8.8](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.7...2.8.8) (2026-03-26)

### Features

- update readme[ ](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/403570448c213269eb1b475e1b9ff5a2155dd630)

## [2.8.7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.6...2.8.7) (2026-03-13)

### Features

- remove tailwindcss ([dd3c482](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/dd3c482cb51c5b1696448a15d65f8b8f5587f248))

## [2.8.6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.5...2.8.6) (2026-03-12)

### Bug Fixes

- Fixed an issue with parsing embedded links. ([84e976d](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/84e976d35694c79e76ca3db5630c38016da17e33))

## [2.8.5](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.4...2.8.5) (2026-03-11)

### Bug Fixes

- Spin  is deprecated ([d2fe316](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d2fe3166f64de8dd909adb894c1e8d447ef78b58))

## [2.8.4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.3...2.8.4) (2026-03-10)

### Bug Fixes

- sheet table cannot be edited ([4637c56](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/4637c56c71e33803e6b3651e1e076a05f9bf185e))

## [2.8.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.2...2.8.3) (2026-03-09)

### Bug Fixes

- mobile render fonts bug ([1a8edf0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/1a8edf00bee73eccd3dceb64830df3a2a3317556))

## [2.8.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.1...2.8.2) (2026-03-03)

### Bug Fixes

- Crash caused by iPad font loading bug ([b6a532d](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b6a532dd08e358382adc1b8f24d2a8117c6c998a))

### Features

- update readme ([9f6b957](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/9f6b957f504d707d5fd8a5b1a7bc76db003e4b57))

## [2.8.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.8.0...2.8.1) (2026-02-02)

# [2.8.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.9...2.8.0) (2026-02-02)

## [2.7.9](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.8...2.7.9) (2026-01-27)

## [2.7.8](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.6...2.7.8) (2026-01-21)

## [2.7.7](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.6...2.7.7) (2026-01-21)

## [2.7.6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.5...2.7.6) (2026-01-20)

### Features

- update readme ([b2bf0f6](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b2bf0f6bd61078097535eb392bab0976e354238e))
- update readme ([6baefaf](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/6baefaf9e11f2d9d93168156775a7f48bf42ad37))

## [2.7.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.4...2.7.5) (2026-01-07)

### Features

- Fix the application crash issue caused by the mobile version's lack of support for custom fonts. ([507c549](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/507c549f2e14d57ad9ba52ca958a7c8edeceb5bd))

## [2.7.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.3...2.7.4) (2026-01-07)

### Bug Fixes

- custom font ([cdaf57c](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/cdaf57ca372f9b4348adbdae22644e833cee55fb))

## [2.7.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.2...2.7.3) (2026-01-07)

### Bug Fixes

- Fix the application crash issue caused by the mobile version's lack of support for custom fonts. ([acfba67](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/acfba67151adaebe864836e71fd9e406b8951506))

## [2.7.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.1...2.7.2) (2026-01-07)

### Bug Fixes

- Fix the issue of the mobile version being unusable ([191f229](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/191f229bc3736dc299d828a5b7fddc106043b2de))

## [2.7.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.7.0...2.7.1) (2026-01-05)

# [2.7.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.6.0...2.7.0) (2026-01-04)

# [2.6.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.5.0...2.6.0) (2025-12-22)

### Features

- AI 助手接入 ([7e809b2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/7e809b234fda67fbfce502c55dad9eeb1095403e))
- 添加ai配置 ([b61f8f4](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b61f8f4ef28875a1d9eb01aaa00c72562827e807))

# [2.5.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.4.1...2.5.0) (2025-12-10)

### Features

- user guide ([51ba316](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/51ba316f1ccf9b50a086884322c7f6080197a57e))

## [2.4.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/2.4.0...2.4.1) (2025-11-27)

### Bug Fixes

- Fixed chart editing bugs ([ed3f66b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/ed3f66b75755df229e12ace8bb193a114973843c))

# [2.4.0](/compare/2.3.4...2.4.0) (2025-11-13)

### Features

- **charts:** update echarts to version 6.0.0 a6bcb66

## [2.3.4](/compare/2.3.3...2.3.4) (2025-11-11)

### Features

- **import-export:** import loading 149fb31

## [2.3.3](/compare/2.3.2...2.3.3) (2025-11-11)

### Bug Fixes

- can not save when renamed file f16801d

## [2.3.2](/compare/2.3.1...2.3.2) (2025-11-04)

### Bug Fixes

- **import-export:** Fix importing formulas containing line breaks and unnecessary spaces 325bc90

## [2.3.1](/compare/2.3.0...2.3.1) (2025-11-04)

### Bug Fixes

- **import-export:** fixed import shared formula 12011fd

# [2.3.0](/compare/2.2.1...2.3.0) (2025-10-21)

### Features

- **import-export:** optimize data import performance 0982680

## [2.2.1](/compare/2.2.0...2.2.1) (2025-10-14)

### Bug Fixes

- Fix the issue where data was not saved during unload. c91f108

# [2.2.0](/compare/2.1.4...2.2.0) (2025-10-12)

### Features

- Optimize storage strategy a4cc606
- save c77dc87

## [2.1.4](/compare/2.1.3...2.1.4) (2025-10-11)

### Bug Fixes

- image not edit 581e82b

## [2.1.3](/compare/2.1.2...2.1.3) (2025-10-06)

### Bug Fixes

- import xlsx file not save data ab3cee5

## [2.1.2](/compare/2.1.1...2.1.2) (2025-10-03)

### Bug Fixes

- rename file can not save data 562e45b

## [2.1.1](/compare/2.1.0...2.1.1) (2025-09-29)

# [2.1.0](/compare/2.0.2...2.1.0) (2025-09-28)

### Features

- rename 3aed166
- 重命名修改链接 2064308

## [2.0.2](/compare/2.0.0...2.0.2) (2025-09-11)

### Features

- remove vite alias d341e07
- update readme d1a8f52
- vite config setting ba681e1

# [2.0.0](/compare/1.12.11...2.0.0) (2025-09-10)

### Bug Fixes

- save data 1675984

### Features

- @ljcoder/smart-sheet 引入路径 fffc6a9
- add @hello-pangea/dnd 4af0458
- add tab, handle tab content 14eca3f
- add tab, handle tab content 572b310
- add tab, set default tab 76d265d
- copyFile path change 07f18b3
- copyFile path change 53f4ea6
- kanban be74877
- kanban data 3a0363d
- kanban drag handle 2d03a17
- kanban get data 8ba092f
- kanban reload c9a2ee5
- Refactor into React components f5f261a
- remove release workflow 196b0bc
- rename ExcelProView f741d64
- rename tab a3035f6
- render kanban 8857db4
- render sheet 0cc922c
- save data e285cee
- save data 2595683
- save data 11445bf
- save data 860a26b
- scroll ro range 708f58c
- sheet debounceSave d195ac7
- sheet last data 1b8dba4
- sheet save data d37cbe7
- sheet更改通知 0e4c200
- tab render, RenameModal 8d77a16
- univerContext 681e8f4
- 引入看板组件 ab1d2d0
- 数据保存 bug, 待解决 11e0d18
- 样式修改 2bb03f6
- 看板更改表格同步不触发重新渲染看板 b7c542b
- 看板样式修复 de37aef
- 看板设置 064993e
- 看板配置 d3a1a20
- 解决保存数据一致性问题 b7dfb6a
- 解决内存泄露 fc1d6a5
- 调整看板 2970571

## [1.12.11](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.10...1.12.11) (2025-08-14)

### Bug Fixes

- **chart:** Fix the issue where the chart is not displayed ([01fc0da](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/01fc0da21d1fd201c4b84da00c041c562f0b5782))

## [1.12.10](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.9...1.12.10) (2025-08-12)

### Bug Fixes

- Number format locale setting not respected in embedded sheet ([683a131](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/683a1319028c8898e9e8e6e68a6259216721b04d))

## [1.12.9](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.8...1.12.9) (2025-08-11)

### Features

- udpate univer 0.10.3 ([d761b70](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/d761b704c906f8e247764ac06980657dfe130a2e))

## [1.12.8](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.7...1.12.8) (2025-07-28)

### Features

- set number format local ([642b484](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/642b48497e2503d96ad57272d1dc088182957edb))

## [1.12.7](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.6...1.12.7) (2025-07-28)

### Features

- set number format local ([50816fe](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/50816fec0bbc0d58d8575c0222fbab91efed89ab))
- updated univer to version 0.9.1 ([97d1ee2](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/97d1ee20ad52e81bcbe3e165f750cd455c01538e))

## [1.12.6](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.5...1.12.6) (2025-07-02)

## [1.12.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.4...1.12.5) (2025-06-30)

### Bug Fixes

- **import-export:** Fix color export bug ([4bf9416](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/4bf94169835f39cd86f39a5d7e124e51cf53b9e5))

## [1.12.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.3...1.12.4) (2025-06-18)

### Bug Fixes

- **import-export:** fix export bug ([f8de572](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/f8de572b44178885f0d57cb2ef9ed1b8ed67f12f))

## [1.12.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.2...1.12.3) (2025-06-13)

### Features

- **menu:** Set menu to simple mode ([dae824a](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/dae824ab101c74103366312e8da05de429afb412))

## [1.12.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.1...1.12.2) (2025-06-12)

### Bug Fixes

- **formula:** Cell Formulas dont seem to update cells when other cells update ([c55a170](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/c55a170c56a2d8d5760aced745086642f141f486))

## [1.12.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.12.0...1.12.1) (2025-06-11)

# [1.12.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.9...1.12.0) (2025-06-11)

### Features

- add note and table plugin ([8599740](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/85997408761c0542c2dc7af1907cb9c82b94e40a))
- update univer to 0.8.0, add dark mode ([2890e89](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/2890e896f83b414f03ef2c220825097cd331ec70))

## [1.11.9](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.8...1.11.9) (2025-05-12)

### Features

- **univer:** patch engine-render ([9a4021c](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/9a4021ce8d1916238de9893fe8044ef5b735534e))

## [1.11.8](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.7...1.11.8) (2025-05-12)

### Features

- **univer:** update version 0.6.10 ([205ba04](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/205ba04d50f91b55ce3bce23e85e4cba5cfe730d))

## [1.11.7](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.6...1.11.7) (2025-05-12)

### Bug Fixes

- **import-export:** Export of the repair formula bug ([d8744c6](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/d8744c69bcd288913daa7dd7fbeba376ef69ac74))

## [1.11.6](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.5...1.11.6) (2025-04-01)

### Features

- updated univer 0.6.7 ([d41608d](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/d41608db742de55f9bef14aa226666b3689b307e))

## [1.11.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.4...1.11.5) (2025-04-01)

### Bug Fixes

- hover popover ([8cfe521](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/8cfe521221f09ccc5f6434b119eed68ca6b4b308))

## [1.11.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.3...1.11.4) (2025-03-28)

### Bug Fixes

- **charts:** embed link bug ([c73429f](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/c73429fa09665e52514b4ca12ce613956b1f02ce))

## [1.11.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.2...1.11.3) (2025-03-28)

### Bug Fixes

- **charts:** Fixing chart display bug ([e81a8b7](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/e81a8b71115a77915ef94f5a95e8ebcb8152214b))
- **chart:** update version 0.2.3 ([464be7c](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/464be7cf819979a3ede8b410f369f2d0ed314586))

## [1.11.2](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.1...1.11.2) (2025-03-26)

## [1.11.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.11.0...1.11.1) (2025-03-25)

### Bug Fixes

- fix import rich text bug ([77fbb7e](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/77fbb7e1eef7a85884cd0f5fa246a13b597c8349))

### Features

- update readme ([9415d7f](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/9415d7fd11054ba8861f12225cd8878153b296a6))

# [1.11.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.10.4...1.11.0) (2025-03-16)

### Features

- outgoing link ([b683761](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b683761c4ab61f205a2c0f2d931ebd5ecb452a58))

## [1.10.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.10.3...1.10.4) (2025-02-27)

### Features

- add loading overlay ([81faa9a](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/81faa9aacfaac77437d0743f625c5a37d0425853))

## [1.10.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.10.1...1.10.3) (2025-02-18)

### Features

- add univer setting ([9a38fa0](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/9a38fa0557737d2b385cdfbe0741a7bc1df2a46b))
- mobile render mode ([fa88eae](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/fa88eaee1c72f0b6923aa4cdeb14c1fc9893a878))

## [1.10.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.10.1...1.10.2) (2025-02-18)

### Features

- add univer setting ([9a38fa0](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/9a38fa0557737d2b385cdfbe0741a7bc1df2a46b))

## [1.10.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.10.0...1.10.1) (2025-02-16)

### Bug Fixes

- High memory usage ([2f5fc10](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/2f5fc10784763011bbe41c7d1615bf41d08a809d))

# [1.10.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.9.3...1.10.0) (2025-02-16)

### Features

- udpate univer 0.6.0 ([f1a9d7d](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/f1a9d7d76650dd1e06e8d4501b4d01a5ea619e28))

## [1.9.3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.9.2...1.9.3) (2025-02-16)

### Bug Fixes

- import authorization ([9817d0a](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/9817d0a5117de752c04abd51af986750efeb8e0d))

### Features

- udpate readme ([b7276dd](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b7276dd7d7f61d4f0bc2aed3a8d62a5e9fa60d29))

## [1.9.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.9.1...1.9.2) (2025-02-14)

### Features

- **embed-link:** update to v1.4.0 ([a4fa343](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/a4fa343c152b1538eadcc5948306c203884ac993))

## [1.9.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.9.0...1.9.1) (2025-02-14)

### Bug Fixes

- **authorization:** authorization bug ([3436e5f](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/3436e5fe178dfa8090e897a80a10cc2e9995ecbe))

# [1.9.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.6...1.9.0) (2025-02-13)

### Features

- **import-export:** import data validation, import image, export image ([9344e97](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/9344e97f9632af95f10720cf9e2b874be703b61a))

## [1.8.6](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.5...1.8.6) (2025-02-10)

### Features

- check ([3dd23ae](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/3dd23ae74abdb38fb0385113676ba01a2e7dcf1c))
- update readme ([e768fe1](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/e768fe19c8cc223341e2d627b53ac3b06fa0126d))

## [1.8.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.4...1.8.5) (2025-02-06)

### Bug Fixes

- chart css bug ([400b479](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/400b47905fe4c60c64068d8b2a0fb83d6b19bc7b))

## [1.8.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.3...1.8.4) (2025-02-06)

### Features

- In order to enhance the user interface presentation on mobile devices, it is imperative to eliminate the editing capabilities and simultaneously address the permission-related issues that have been identified. ([cac141a](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/cac141a0109c78eb07ed68ee6e7f09518e7b89e4))
- update readme ([2a1b6d2](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/2a1b6d2bd5ae62492abf1db09f3b39914233143c))

## [1.8.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.2...1.8.3) (2025-01-21)

### Features

- Hide font Settings and permission protection menus ([128dc05](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/128dc0568dfe319030763769a54649fb13521bc0))

## [1.8.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.1...1.8.2) (2025-01-20)

### Bug Fixes

- create menu icon ([b0cb273](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/b0cb27356f0d0b891f0660328653b14e825f6129))

## [1.8.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.8.0...1.8.1) (2025-01-20)

### Bug Fixes

- Fixed issues with form creation and destruction timing ([4dcaa42](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/4dcaa42b00c4fc5e7e7f1ed85cd33298238d7bc6))
- Fixed issues with form creation and destruction timing ([6e30134](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/6e3013427c1323b14bdbc2a7254439736de4661d))

# [1.8.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.7...1.8.0) (2025-01-18)

### Features

- added export feature ([44ad4c3](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/44ad4c3e8ea0c2255570e89079b8f94c4895e2f4))
- update readme.md ([a01ef5b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/a01ef5b7193e44c023599b6ff4c1fa9b9bf3c299))

## [1.7.7](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.6...1.7.7) (2025-01-16)

### Features

- Displays Footer of the Table ([6c6d31d](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/6c6d31d7089d24d1282155e3df75db9af23aaeab))

## [1.7.6](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.5...1.7.6) (2025-01-10)

### Bug Fixes

- UniverSheetsDrawingUIPlugin dependency bug ([a3a1f33](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/a3a1f33dcf24fb0c7055eb2d7745dedf355db4c7))

### Features

- update readme ([25a7181](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/25a7181250748784c00d00114c047e1a30902786))

## [1.7.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.4...1.7.5) (2025-01-09)

### Bug Fixes

- Embedded links HTML Rendering ([2f04c86](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/2f04c8673282f75a157123793ec710fe6496b2ff))

## [1.7.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.3...1.7.4) (2025-01-09)

### Bug Fixes

- Embedded links HTML Rendering ([fa64c66](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/fa64c668882be80b7399d65b429aab32926b3a9e))

## [1.7.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.2...1.7.3) (2025-01-09)

### Bug Fixes

- Embedded links support special characters and multiple languages ([57529b1](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/57529b19d543aeac18636a8752e0cf69fd6c3635))

### Features

- issues template ([eda91a4](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/eda91a45ccd4545c799aca98d151b3060eb3fb97))

## [1.7.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.1...1.7.2) (2025-01-07)

### Bug Fixes

- Add Deduplication Logic for Authorization Codes ([63381f0](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/63381f044727844c368a8eef81b50fbf6167a80f))

## [1.7.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.7.0...1.7.1) (2025-01-07)

### Features

- Embedded Links Adapt to Chinese Sheet Names ([1264edb](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/1264edb24d3fdc9e2e3c8ec8877df98f0158677c))

# [1.7.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.6.2...1.7.0) (2025-01-07)

### Features

- Embedded Link Navigates to the Source File and Highlights the Selection ([f7be561](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/f7be5617c031e129ddbaec66a52cb0abd24d7134))
- Embedded Link Navigates to the Source File and Highlights the Selection ([c95895a](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/c95895adf3b1fa5719f1d49fe32a4faf675dd2b0))

## [1.6.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.6.1...1.6.2) (2025-01-06)

### Bug Fixes

- Embedded Link Renders Chart Data Incorrectly ([b7937e5](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/b7937e57cd286bc6623d47f80d0bb00149728022))

## [1.6.1](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.6.0...1.6.1) (2025-01-05)

### Bug Fixes

- plugin not working ([aaf1769](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/aaf1769d6eb3028ab8c65afea145e8f4c3c061fe))

# [1.6.0](https://gitee.com/ljcoder2015/obsidian-sheet-plus/compare/1.5.3...1.6.0) (2025-01-05)

### Features

- 生成嵌入链接插件 ([b021053](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/b0210533b7157146535a29c9ff4a9096c14a955f))
- embed chart link & import plugin ([3e855df](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/3e855df2c1f1fc7a48ca73394f658aacfa7ff1f3))
- embed chart link & import plugin ([adaeb59](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/adaeb59995894a42e1392a9aec4a40617b18f677))
- **location:** 图表渲染 ([ef2fe4b](https://gitee.com/ljcoder2015/obsidian-sheet-plus/commits/ef2fe4b23240ed4e9c4513fb76b019e73c3472b3))

## [1.5.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.5.2...1.5.3) (2024-12-26)

### Features

- workflow 修改 ([1af4d24](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/1af4d24df7a8ee273b88670f71d45770f956686a))

## [1.5.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.5.1...1.5.2) (2024-12-25)

### Features

- charts ([ee72d4c](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/ee72d4c6db7984e34b41440b10126a42d40f8c70))

## [1.5.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.5.0...1.5.1) (2024-12-19)

### Bug Fixes

- memory ([77c9a65](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/77c9a6598a55616708d82f8b1d6ffdaed8992f58))

# [1.5.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.4.4...1.5.0) (2024-12-05)

## [1.4.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.4.3...1.4.4) (2024-11-05)

### Bug Fixes

- embed blank bug [#47](https://github.com/ljcoder2015/obsidian-sheet-plus/issues/47) ([dc2b321](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/dc2b321d7267682ec63b96214262392b096839f9))

## [1.4.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.4.2...1.4.3) (2024-11-01)

### Bug Fixes

- pathched @univerjs/engine-render\@0.4.2 ([0e44d95](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/0e44d9566749af7d65942ca36d500e17a2f3c42e))

## [1.4.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.4.1...1.4.2) (2024-11-01)

## [1.4.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.4.0...1.4.1) (2024-10-18)

### Bug Fixes

- 44 Hover Edito ([1a1235d](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/1a1235db6a062d658af57e5eb97a54b146e602a0))

# [1.4.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.6...1.4.0) (2024-10-17)

## [1.3.6](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.5...1.3.6) (2024-09-11)

## [1.3.5](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.4...1.3.5) (2024-08-23)

### Bug Fixes

- window\.process bug ([eb52b77](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/eb52b7777f01cb75d61c26c3c727eac31bbc7a24))

## [1.3.4](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.3...1.3.4) (2024-08-21)

### Bug Fixes

- iPad OS兼容性问题 ([68872b5](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/68872b5d2ecce2f3acc0c801577bd6ae262486ae))

## [1.3.3](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.2...1.3.3) (2024-08-15)

### Bug Fixes

- memory leak ([ffb2384](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/ffb2384b80f8a670d5e031605ef73136823a9ded))

## [1.3.2](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.1...1.3.2) (2024-08-12)

## [1.3.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.3.0...1.3.1) (2024-07-16)

# [1.3.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.2.1...1.3.0) (2024-07-03)

## [1.2.1](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.2.0...1.2.1) (2024-07-01)

### Features

- update readme ([4b4e021](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/4b4e021b1369295d6cc8d942a2871409006de657))

# [1.2.0](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.1.8...1.2.0) (2024-06-05)

## [1.1.8](https://github.com/ljcoder2015/obsidian-sheet-plus/compare/1.1.7...1.1.8) (2024-05-29)

### Bug Fixes

- update readme ([1f5529d](https://github.com/ljcoder2015/obsidian-sheet-plus/commit/1f5529dbf72cf4ee0fc93cfe53f08d4de0784f3d))

## [1.1.7](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.6...1.1.7) (2024-05-28)

## [1.1.7](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.6...1.1.7) (2024-05-28)

## [1.1.6](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.5...1.1.6) (2024-05-24)

### Bug Fixes

- Indexing taking a long time for sheet file ([a8560c4](https://github.com/ljcoder2015/obsidian-excel-plus/commit/a8560c4be85c7f32158100f1b0545c8f815f8468))

## [1.1.5](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.4...1.1.5) (2024-05-23)

### Bug Fixes

- Avoid "settings" in settings headings ([b47a3dc](https://github.com/ljcoder2015/obsidian-excel-plus/commit/b47a3dc93dac1b428540bf99e8755bab5d3a4008))

## [1.1.4](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.3...1.1.4) (2024-05-22)

### Bug Fixes

- release issues ([6e1ff94](https://github.com/ljcoder2015/obsidian-excel-plus/commit/6e1ff94de5f55e6999f0a96d85c90ed21ac3004d))
- release issues ([fe67133](https://github.com/ljcoder2015/obsidian-excel-plus/commit/fe671335b7fb7ef75f8c8a686cab459293a4968f))

## [1.1.3](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.2...1.1.3) (2024-05-20)

## [1.1.2](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.0...1.1.2) (2024-05-16)

### Bug Fixes

- release config ([9ae108a](https://github.com/ljcoder2015/obsidian-excel-plus/commit/9ae108a7556c807f170d4038cd0d21aef592c01a))
- workflow ([8f494ec](https://github.com/ljcoder2015/obsidian-excel-plus/commit/8f494ecb23976cb4a19f4e622b0b86f01418dd0a))

### Features

- readme ([d055273](https://github.com/ljcoder2015/obsidian-excel-plus/commit/d055273bfe5c44896d9b23a06d0c56c0b95f6484))

## [1.1.1](https://github.com/ljcoder2015/obsidian-excel-plus/compare/1.1.0...1.1.1) (2024-05-16)

### Bug Fixes

- release config ([9ae108a](https://github.com/ljcoder2015/obsidian-excel-plus/commit/9ae108a7556c807f170d4038cd0d21aef592c01a))
- workflow ([8f494ec](https://github.com/ljcoder2015/obsidian-excel-plus/commit/8f494ecb23976cb4a19f4e622b0b86f01418dd0a))

### Features

- readme ([d055273](https://github.com/ljcoder2015/obsidian-excel-plus/commit/d055273bfe5c44896d9b23a06d0c56c0b95f6484))

# [1.1.0](https://gitee.com/ljcoder2015/obsidian-excel-plus/compare/1.0.3...1.1.0) (2024-05-16)

### Bug Fixes

- correct translation for "FOLDER" to "Папка" ([03eca25](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/03eca25eab81c0030b618f8e744c0ecc35dd59fe))
- correct translation for "FOLDER" to "Папка" ([cd590f9](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/cd590f97cf75d689ffae96cbd59c95df517390e7))
- 修复发布插件问题 ([576de3b](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/576de3b982920b51ca13707b87f35cf517a04f66))

### Features

- add Russian language translation (src/lang/locale/ru.ts) ([2195dff](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/2195dffc5b202551397299965fc7cd6462fa3323))
- add Russian language translation (src/lang/locale/ru.ts) ([19b7fe0](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/19b7fe0ad91a11d900647f415a541bb814b7f7e8))
- change to vite ([92889c9](https://gitee.com/ljcoder2015/obsidian-excel-plus/commits/92889c92f1c23cd4e68bbb224d8cdf8ab66a3ab2))
