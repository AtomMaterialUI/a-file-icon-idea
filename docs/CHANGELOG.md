# Changelog

## Changelog

### Features

### Fixes

### Removals

### Additions

### Other

## 212.0.0 (21.2.0)

### Features

- Adding latest UI Icons:
  - **Air**
  - Kubernetes
  - Docker
  - JavaScript
  - DataBase

### Additions

- **New File Icons**:
  - A11y
  - Alchemy
  - AsyncAPI
  - Aube
  - Canopy
  - CNB
  - Codemod
  - Convex
  - Detox
  - DevPrune
  - Disclaimer
  - DJLint
  - Jules
  - Kelft
  - Kiro
  - Mergify
  - Nika
  - Nitro
  - NXD
  - Postgraphile
  - PyTorch
  - SolidJS
  - Subatom
  - Trivy
  - ty
  - Wasp
  - W++
  - Zod
- **New Folder Icons**
  - A11y
  - Anthropic
  - C
  - C++
  - CNB
  - Codemod
  - Cogs
  - Convex
  - Dashboard
  - DevOps
  - Disclaimer
  - Dollar
  - Evaluation
  - gRPC
  - Jules
  - Kiro
  - Kiro Powers
  - Kiro Steering
  - Login
  - Nika
  - OpenAI
  - OpenSpec
  - Payment
  - Postgraphile
  - Presenter
  - Products
  - Sheets
  - Shopify
  - Signup
  - Subatom
  - Tailwind
  - TensorFlow
  - Wishlist

## 211.0.0 (21.1.0)

### Fixes

- Fixed folder icons not showing in **Remote Development** (JetBrains Gateway / Toolbox remote): folders with an association rendered with no icon at all.
- Fixed the plugin not loading in the **JetBrains Client** in split mode (Remote Development): UI icons, settings pages and toolbar actions now apply on the client, and settings are kept in sync with the host. Install the plugin on both the host and the client.

## 210.0.0 (21.0.0)

### Fixes

- This version is a complete overhaul of the icon-matching engine, designed to improve performance. Thanks to AI's assistance, we managed to
  get rid of the **index**, which was causing a lot of issues to users and dramatically tanked performance. Hopefully, the new caching
  engine is much more efficient.
- We also improved the performance of the **Hollow Folders**, which was running at every rendering cycle.
- We replaced the old, clunky icon selector in the **Associations** Tables with a custom selection popup which is much faster, with search
  capabilites and an easier UI.
- Fixed the **Big Icons** setting no longer working since the 2026.2 release
- Fixed the **PSI Associations** patcher no longer working due to a change in the `SVGColorProvider`.

## 201.0.0 (20.1.0)

### Fixes

- Fix the issue where older saved associations weren't migrated to the new format
- Fix the issue where PSI icons overrode the File Icons
- Fix the issue where custom icons would not get the accent/themed color or the custom size applied
- Fix the issue where selected icons in the Project Tree would revert back to their default color
- Prevent settings' icons from being scaled with custom size
- Support for `.cts/.mts` files

### Additions

- **New File Icons**:
  - AAB
  - Agents.md
  - .aiassistant files
  - AppWrite
  - Bashly
  - Chromatic
  - Claude
  - Crossplane
  - Crush
  - Cursor
  - DBT
  - Doppler
  - Glow
  - GritQL
  - Happo
  - Lynx
  - MCP
  - MrPack
  - ONNX
  - OpenTofu
  - Oxc
  - Packer
  - Prompt
  - Quarkdown
  - Quarto
  - Rolldown
  - RStack
  - SaltStack
  - Skill.md
  - TOON
  - TSDown
  - UV
  - Verse
  - VHS
  - Vitest Files
  - Warp.md
- **New Folder Icons**
  - .aiassistant
  - Agents
  - Airflow
  - AppWrite
  - Archived
  - Assembly
  - Blogs
  - Composables
  - Crossplane
  - Cursor
  - Deprecated
  - DAL
  - Eslint
  - Forms
  - Go
  - GritQL
  - Junie
  - MCP
  - Metro
  - News
  - Postman
  - Proxy
  - Prompts
  - R
  - Redis
  - SaltStack
  - Scrap
  - Skills
  - TRPC
  - Vectors

## 200.0.0 (20.0.0)

### Features

- **Automatic Detection**: Automatically detect and enable disabled associations at project open.
- **Per-project Associations**: Ability to add associations per-project.
- **Custom PSI Icons**: Add a new table allowing you to replace PSI Icons.
- **New UI Icons**: The _New UI Icons_ are now enabled by default.
- **Updated Documentation**: Check the new documentation at https://a-file-icon-idea.netlify.app/

## 104.0.0 (10.4.0)

### Features

- Disable most associations except the most popular ones to improve performance
- Add more New UI Icons

### Fixes

- Support for 2026.1 EAP

## 103.0.0 (10.3.0)

### Fixes

- Fix the White Square Issue on Windows (thanks @KrisAphalon)

## 102.0.0 (10.2.0)

### Fixes

- Improve icons searching perforance (thanks @KrisAphalon)

## 101.2.1 (10.1.3)

### Fixes

- Performance Improvement by using cache for known non-existent resources

## 101.2.0 (10.1.2)

### Fixes

- Fix `Reindexing icons` action not working since last update
- Fix metadata icon too large

### Additions

- New Icons: Typst and ePub
- Change Unity icons

## 101.1.0 (10.1.1)

### Fixes

- Fix custom associations not loaded

## 101.0.0 (10.1.0)

### Features

- Add an option in the settings to disable indexing in the case it causes the IDE to crash!
- **New Icon Pack**: CSS (New Icon)

### Fixes

- Fix infinite indexing loop
- Add a caching map to avoid recalculating indexed icons
- Trying to fix the rare error of `Class initialization must not depend on services`
- Support *Icon Viewer 2* plugin

### Additions

- *File Icons*:
  - Ruff
  - Stryker
  - Wrangler
  - Beancount
  - Keystatic
  - Lyric
  - Markdoc
  - Nest Healthchecks
  - Nest Fixtures
  - ShadCN Config
  - Copilot
  - Stackblitz
  - Taze
  - Sway
  - Wxt
  - Zeabur
  - C3
  - Mise
  - Textlint Ignore
- *Folder Icons*:
  - Liquibase
  - Obsidian
  - Trash
  - Nx

## 100.0.0 (10.0.0)

### Features

- **Performance Improvement**: Using an index for querying associations instead of iterating over the list
- **New Feature**: Adding associations on the fly via the context menu

### Fixes

- Disable *Hollow Folders* when the *Enable Folder Icons* option is disabled.
- Fix the *Old Toolbar* menu
- Fix Custom Associations' icon selector

## 98.0.0 (9.8.0)

### Fixes

- Fix bigger test icons
- Improve some icons' colors in Light themes
- Use a better API for the "Old Toolbar" action
- Add some optimizations

### Other

- Add more UI Icons and New UI Icons
- Remove `data-big` svg attribute and use the `width` attribute instead

## 97.0.0 (9.7.0)

### Fixes

- Performance Improvement by using a cache for associations
- Fix "Fix Actions Buttons Color" color
- Update Action Buttons Color on theme change when the setting is enabled
- Added missing New UI icons

## 96.0.0 (9.6.0)

### Features

- **Angular** Icon Pack
- **NextJS** Icon Pack
- New Arrow Style: **Circle**
- New option: **Fix Action Buttons Color
  **. This will change the color of the Toolbar buttons to a darker color for a better contrast with the plugin icons.

### Additions

- **Folders**:
  - astro
  - conductor
  - fluig
  - TOTVS
  - internal
  - parcel
  - scons
  - sst
  - styled
  - webcomponents
  - rpc
  - seeds
  - interceptor
  - mindsdb
- **Icons**:
  - Benchmark
  - contenthook
  - duc
  - garden
  - nest commands
  - nest cron
  - nest handlers
  - nest listeners
  - nest queues
  - nest types
  - nest utils
  - phpstan
  - scons
  - sst
  - swlang
  - umi
  - velociraptor
  - Next.JS icons
  - alfred
  - gleam
  - kdu
  - rindo
  - wite
  - knip
  - quokka
  - payload CMS
  - pkl
  - eslintconfig
  - pdm
  - huff
  - vedic
  - biome
  - concourse
  - mindsdb
  - puppeteer
  - nest args
  - Nest GQL
  - Nest Input
  - Nest loader
  - Nest scalars
- Newer UI Icons

### Other

- Move to Gradle Plugin 2.0
- Optimize SVG icons

## 95.0.0 (9.5.0)

### Fixes

- Fix conflict with the Randomness plugin
- Support for 2024.1

## 94.1.0 (9.4.1)

### Fixes

- Fix the issue with Filter making the IDE crash

## 94.0.0 (9.4.0)

### Additions

- Biome
- Permify
- SPWN
- Nest Constants
- Nest Entity
- Nest Processor
- Nest Subscriber

### Other

- Update IntelliJ Gradle
- Support for 2023.3

## 93.1.0 (9.3.1)

### Fixes

- Fix typo for `binaryOther` leading to icon not existing.
- Restore PSI icons not applied for Java and Kotlin

## 93.0.0 (9.3.0)

### Features

- Support for **Custom Folder Open Icons**. You can now define your custom hollow folders!
  - If you define a _Custom Folder Icon_ without a _Custom Folder Open Icon_, the folder icon will be set for both the closed and open
    states
  - You can define a _Custom Folder Open Icon_ without a _Custom Folder Icon_, it will be displayed only when you have an opened file of
    that folder.
  - You need the _Hollow Folders_ option enabled.
  - For Rider, you need to disable the _Low Power Mode_.
- Add back _Custom Associations_ for **PHP, Java and Kotlin**!

### Fixes

- Improve *line height*: now the line height is changed only if one of the options "Custom Size" or "Custom Line Height"
  are set. Otherwise it will use the IDE default.
- Fix the search icon color.
- Duplicate some icons in order for the color feature to work properly (for example, in associations such as "Kotlin Tests Folder" or "Jest
  Files", to be separated from the regular Kotlin/Jest icons).
- Fix Custom Associations not working on Windows (hopefully!)

### Additions

- Add NestJS resolvers
- Add NestJS models
- Icons: C, CSharp, QSharp, Turborepo, SWCRC, SyncPack, FormKit, Lottie, Containerfile, Containerignore, CSharpier, Docker Bake, HappyX,
  Panda, Plastic SCM, Taurignore
- Folders: Bot, Plastic SCM, UI, Swagger, Gitea, Lottie, Turborepo

## 92.0.0 (9.2.0)

### Other

- Add a lot more UI icons, mostly related to the New UI
- Fix deprecations
- Fix some wrong svg files

## 91.0.0 (9.1.0)

### Fixes

- Fix performance issue caused by the new DSL for the IconPatchers
- Fix the "Customize Toolbar"

## 90.0.0 (9.0.0)

### Features

- Complete redesign of the settings pages to **Kotlin UI DSL v2**:
  - Easier to maintain
  - Easier to add new settings
  - No need for a separate plugin
  - Removal of many old code not needed any more
- New Setting: **Icon Packs**: now you can disable certain icon packs directly from the settings rather than the Custom Associations:
  - Angular
  - Nest
  - Redux
  - NgRx
  - Recoil
  - Ruby
  - Rails
  - Tests
- New Setting: **Saturation**: Now you can tone up the saturation of the icons
- **Ruby** projects are now showing PSI Icons, just like PHP, Java and Kotlin (but you can disable it if you want)

## 88.0.0 (8.8.0)

### Additions

- File Icons:
  - `tokei`
  - `tokeignore`
  - `skaffold`
- Folder Icons
  - `analytics`, `graphs`, `metrics`
  - `parsers`

### Fixes

- Restore logo icons

## 87.1.0 (8.7.1)

### Fixes

- Remove SVG with base64 icons temporarily since it is broken in the latest EAP

## 87.0.0 (8.7.0)

### Fixes

- Change ngRx, Redux and Ruby associations to only check for the closest parent folder instead of any parent folder
- Adding last UI Icons

## 86.0.0 (8.6.0)

### Other

- Support for 2023.1 EAP

## 85.0.0 (8.5.0)

### Features

- Use the _Arrow Styles_ for the gutter folding icons

### Fixes

- Fix the ngRx taking priority to TypeScript files
- Fix collaboration icons (GitHub PR)

## 84.0.0 (8.4.0)

### Fixes

- Execute `IconPathPatcher` action before all services, rather than `PostStartupActivity`
- Update Ruby Icons

### Additions

- Icons:
  - Test Kotlin
  - Test PHP
- Parent folders:
  - GitHub files: `.github/*.yaml`
  - Plugin manifests: `META-INF/*.xml`
  - Test files: `tests?/*`, `units?/*` and `specs?/*` (for all main languages)
  - Ansible files: `ansible/*.yml`
  - Bean files: `beans?/*.java`
  - Bloc files: `blocs?/*.dart`, `events?/*.dart`, `states?/*.dart`
  - Docker files: `docker/*.dockerfile`, `dockerfiles?/*.yml`
  - Eslint files: `eslint/*.yml|json|[cm]?js|ts`
  - Expo files: `expo/*.js|json|ts`
  - Gruntfiles: `grunt/*.js`, `gruntfiles?/*.js`
  - Gulpfiles: `gulp/*.js`, `gulpfiles?/*.js`
  - Husky files: `.husky/*.js`, `.husky/*.yml`, `.husky/*.json`
  - Husky Hooks: `hooks/*.sh`
  - Lang files: `langs/*`, `locales?/*`, `translations?/*`, `i18n/*`
  - Jest files: `jest/*.js|jsx|ts|tsx`
  - Mock files: `spy/*`, `mocks?/*`, `stubs?/*`
  - NgRx files: `actions/*.js|jsx|ts|tsx`, `effects/*.js|jsx|ts|tsx`, `reducers/*.js|jsx|ts|tsx`,
    `selectors/*.js|jsx|ts|tsx`,
    `states/*.js|jsx|ts|tsx`, `repo/*.js|jsx|ts|tsx`...
  - Rails files: `channels?/*.rb`, `controllers?/*.rb`, `helpers?/*.rb`, `jobs?/*.rb`, `mailers?/*.rb`, `models?/*.rb`,
    `views?/*.rb`...
  - Redux files: `actions/*.js|jsx|ts|tsx`, `reducers/*.js|jsx|ts|tsx`, `selectors/*.js|jsx|ts|tsx`, `states/*.js|jsx|ts|tsx`,
    `repo/*.js|jsx|ts|tsx`...
  - Rspec files: `rspec/*.rb`
  - Slug files: `slugs?/*.js|jsx|ts|tsx`
  - Storybook files: `storybook/*.js|jsx|ts|tsx`
  - VSCode files: `.vscode/*.json`

## 83.0.0 (8.3.0)

### Fixes

- Correctly reload the UI upon settings sync

### Additions

- Icons:
  - Github Files
  - i18n Bundle Files
  - JetBrains Color Schemes
  - JetBrains' plugin manifests
  - Ansible Files
  - React Native
  - OpenShift
  - Metro
- Folders:
  - OpenShift
  - Red Hat
  - Notebooks
  - Toolkits
  - Toolboxes
  - Managers
  - Moderators

## 82.0.0 (8.2.0)

### Additions

- Pest
- SVGO
- Justfile
- JTE
- ArangoDB
- Candid

### Fixes

- Fix fatal error on LayeredIcon
- Merged the "New UI Icons" setting with the "UI Icons". Now it automatically uses the New UI's icons when the plugin's UI Icons are
  disabled and the user is on the new UI.
- Added newest UI Icons

## 81.0.0 (8.1.0)

### Features

- Support parent directory matching if the pattern contains slash (Thanks @Yogesh!)
- Add support for EditorGroups
- Add support for GitToolbox
- Add missing Docker icons
- Support for Sync Settings framework

### Fixes

- Add cjs, ts, and mjs where js is used
- Add R associations
- Hide Dropdown icon
- Fix PostStartupActivity
- Other UI Icons

### Additions

- Icons:
  - RedwoodJS
  - Cypress Files
  - Moon
  - CodeSandbox
  - Electron Files
  - Japafile
  - Palettes
  - Pinia
  - Quantum
  - RBS Config
  - Size-Limit
  - Systemd
  - Vuepress
  - Abell
  - BFBF
  - Docusaurus
  - GameMaker
  - JSON Schema
  - Madge
  - Roblox
  - Rojo
  - Wally
  - Taskfile
  - Craco
  - Volar
  - Calyx
  - Yggdrasil
  - Concord
  - Woodpecker
- Folders:
  - Contacts
  - Info
  - FAQ
  - ADR
  - CodeSandbox
  - Domain
  - Elixir
  - Pinia
  - Quantum
  - Trait
  - ACF
  - Helm
  - Nuxt
  - Queries
  - Storyblok
  - Playwright
  - Taskfile
  - Vitepress

## 80.0.0 (8.0.0)

### Features

- Support for 2022.3
- New UI Icons for the data providers
- Add latest UI Icons

## 73.0.0 (7.3.0)

### Additions

- New Icons:
  - Dart Bloc
  - Cue
  - HypeStyle
  - JWT
  - Parquet
  - Tauri
  - UnoCSS
  - Compose.yml
  - Amplication
  - Histoire
  - Bun
  - Bunlock
  - SonarCloud
  - Cadence
  - Ansible Galaxy
  - Enc
  - WGSL
  - Wikitext
  - Unison
  - EAS Metadata
  - Carbon
  - Deepsource.io
  - mdsvex
  - Jellycut
- New Folders:
  - cue
  - jwt
  - tauri
  - navigation
  - mac
  - linux
  - windows
  - amplication
  - histoire
  - playbooks
  - adapters
  - decorators

### Fixes

- Fix SVG (Dark) not being recognized by Image Icon Loader

## 72.0.0 (7.2.0)

### Features

- New Setting: **New UI Icons**, to allow using the New UI icons for people that have access to the New UI plugin.
  - Please note that this setting can go in the way of the plugin's own icons, such as the UI and PSI Icons.
- New Setting: **Custom Line Height**. Allows you to customize the line height in the tree views.
- Add "_Reset Settings_" button for easy restoring default settings.
- Added back **Dark variants** of specific icons in the _Associations Settings_. Now you can customize dark themes' icons' colors.

### Fixes

- Fix the Quick Switches (Action Palette)
- Added the names of the _Arrow Styles_ in the settings

## 71.0.0 (7.1.0)

### Features

- Add **Old Toolbar** menu to New UI Toolbar to get back the original toolbar's actions at hand.

## 70.0.0 (7.0.0)

### Features

- You can now override **File and Folder Icons' colors** through _Custom File Associations_!
  - Use the color picker to override the icon color
  - Folder Icons let you specify the Folder Color and Icon Color separately
  - Multicolored icons would only let you change the "main color"
  - Currently this affects both "light" and "dark" icons
  - **Important**: To make it work for custom icons, you will need to add specific attributes on your SVG files:
    - Add `iconColor=<icon name>` for file icons, with `Icon Name` being the exact name of the icon association ("
      Kotlin", "Index", etc)
    - Add `folderColor=<folder icon name>` and `folderIconColor=<folder icon name>` for folder icons, with the same requirement
  - On the same note, **do not change the pre-bundled associations' names**, or the icon coloring will stop working!

### Additions

- Some icons have been duplicated to support multiple colorings. Those are (long list ahead):
  - Android Manifest
  - Android Smali
  - Apache Config
  - APK
  - Artisan
  - Astro Config
  - Azure Pipelines
  - Arch Linux Pacman
  - Babel Config
  - Visual Basic
  - Bazel Config
  - Behat Config
  - Bootstrap RC
  - Berksfile
  - Cabal Project
  - CMakeLists
  - CoffeeLint
  - CommitLint Config
  - Compass Config
  - Composer Phar
  - Composer Lock
  - Cucumber Config
  - Deno Lock
  - Django Config
  - Docz Config
  - Doxyfile
  - Eclipse AspectJ
  - Electron ASAR
  - Electron Forge
  - Emacs Cask
  - Emacs Lisp
  - Ember CLI
  - Firebase RC
  - Firestore
  - Flutter Lock
  - Go Config
  - Gradle KTS
  - Gradle Wrapper
  - GraphQL Config
  - Haskell Config
  - Hasura Config
  - Haxe Lib
  - Helm Chart
  - Istanbul Config
  - Jakefile
  - Jekyll Config
  - Jest RC
  - Kubernetes DEPL
  - Pug Lint
  - Make
  - Nest Config
  - NextFlow Config
  - NPM Lock
  - NPM Shrinkwrap
  - NuGet Config
  - OpenGL Shader
  - OpenGL Vertex
  - Pipfile Lock
  - Perl Config
  - PNPM File
  - Polymer Config
  - Prettier Config
  - Prisma Config
  - Python Version
  - Rakefile
  - React CLI
  - Redis DB
  - RestQL Config
  - Routes
  - RSpec Config
  - Stencil Config
  - Swagger Config
  - Swift Lock
  - Tern Config
  - UnibeautifyRC
  - UOS
  - VSCode Settings
  - Vue Config
  - Vue RC
  - XCode
  - Yarn Clean
  - Yarn Lock
  - ZSRC
- New File Icons:
  - GitHub Actions
  - GitHub Code of conduct
  - GitHub Commit Guidelines
  - GitHub Contributing
  - GitHub Template
  - i18n Properties
  - Angular App Routing
  - Angular CLI
  - Contributors
  - CU Header
  - Danmakufu
  - DLL
  - Elastic Config
  - Apache Do
  - Fakefile
  - Husky Hooks
  - i18n Lang
  - index.html
  - Kazel
  - Lakefile
  - Publish Token
  - More
  - Node Version
  - NVM
  - NgRx Repositories
  - NgRx JS
  - Proxy
  - RBS
  - Rails DB
  - Rails Routes
  - Redux Slice
  - Ruby Gemset
  - RubyGems
  - Ruby EX
  - Ruby Version
  - RVM
  - Vercel
  - Vercel Ignore
  - WSDL
  - XML (new Icon)
  - XSD
- New Folder Icons:
  - admin
  - deploy
  - channels
  - cron
  - features
  - molecules
  - init
  - iosApp

## 65.1.0 (6.5.1)

### Fixes

- Fix new Class Loader exception

## 65.0.0 (6.5.0)

### Features

- Support for JBR 17 and Experimental UI
- Add the **Atom Material Icons** settings on the Experimental UI toolbar
- Enable Experimental UI icons when *UI Icons* is disabled.

## 64.0.0 (6.4.0)

### Features

- New Feature: **Custom Icon Size**. Now you can set a custom icon size for icons (replaces the **Bigger Icons**
  setting)
- Adapt _Project View_ Items' height according to the custom size.

### Fixes

- Fix **Folder Icons** not applying in Rider when not using the _Solution Explorer_
- Fix Settings being exported as `UNKNOWN` when using _Settings Sync_

## 63.0.0 (6.3.0)

### Fixes

- Updated icons

### Additions

- Icons:
  - amplify
  - bandit
  - catala
  - cnab
  - cspell
  - earthly
  - geojson
  - hardhat
  - master UI
  - npm check updates
  - noc
  - plop
  - publiccode
  - recoil
  - remix run
  - rust object notation
  - siyuan
  - styleguidist
  - xstate
- Folders:
  - archetypes
  - schematics
  - crates
  - gallery
  - recoil
  - flux
  - polyfills
  - queries
  - strategies
  - woocommerce
  - xstate

## 62.0.0 (6.2.0)

### Fixes

- Fix icons invisible when UI Icons is disabled

### Additions

- Icons:
  - kustomize
  - vitest
  - steadybit
  - turborepo
  - poetry
  - supabase
  - allcontributorsrc
  - publishToken
- Folders:
  - kustomize
  - jest
  - storage
  - supabase

## 61.0.0 (6.1.0)

### Fixes

- Fix #271 – Add symlink/readonly overlay icon
- Fix #274 - External Libraries
- Update newer UI Icons
- Remove Experimental UI custom icons to use the plugin ones
- Fix deprecations

## 60.0.0 (6.0.0)

### Features

- New mode: **Low Power Mode**. Reduce icon patching by turning off Project View Decorators
- New icons for Rails:
  - controllers
  - mailers
  - helpers
  - jobs
  - serializers
  - factories
  - concerns
  - fixtures
  - channels
  - schemas
  - services
  - seed
  - database.yml

### Fixes

- Support for 2022.1

## 54.1.0 (5.4.1)

### Fixes

- Fix the regression about icons not being replaced in tabs.
- Fix the regression about Java and Images icons getting the default icon instead of the PSI icons

## 54.0.0 (5.4.0)

### Features

- Refactor the project to use the `ProjectViewDecorators` instead of `FileIconProvider`, thus fixing the problems with plugins overriding
  icons provided by the plugin, as well as the icons not showing when using the Remote client.

### Additions

- File Icons
  - Playwright
  - Gymfile, Matchfile, Pluginfile
  - Koka
- Folder Icons
  - fastlane

## 53.0.0 (5.3.0)

### Fixes

- Fix Kotlin PSI Icons not showing on the tabs
- Fix issue where adding associations would show up at the top of the list while scrolling down
- Fix issue where disabled associations would be enabled nonetheless
- Hollow Folders are now working in Rider!
- Folder Decorators and Custom Folder Icons are now working in Rider!

### Additions

- Many new UI Icons:
  - Resharper
  - Rider
  - Spring
  - Gateway
  - Space
  - Logos
- Files:
  - Qodana
  - Safari
  - JFormDesigner
  - nsriignore
  - retextignore
  - remarkignore
  - rehypeignore
  - boringignore
  - bazelignore
  - pubignore
  - Fitbit
  - Go-zero
  - Luau
  - Toit
  - Vanilla Extract
  - Changelog
  - CodeOwners
  - Bundle files in Java and Kotlin

### Other

- Reorganization of the whole project by modules: `common` and `Rider`
- Add linters
- Removed deprecated _Custom File Associations_ settings

## 52.0.0 (5.2.0)

### Additions

- Files: Add MobX and Mock
- Folders: Add objects

### Fixes

- Fix associations not being persisted

## 51.0.0 (5.1.0)

### Additions

- Add Preact association
- Add i18n language codes association (en.js, fr.yml, de.json...)
- More UI icons

### Fixes

- Remove the Binary File association to prevent the plugin to replace fallback icons with the binary file.

## 50.0.0 (5.0.0)

### Features

- New Settings page: **Associations Editor**. The Custom Associations page has been revamped with more features:
  - View all icon and folder associations from the settings page
  - Toggle, Add, Remove and Edit associations easily
  - Search by name and pattern
  - Tweak the associations priorities
  - Reset all custom associations at once
- Deprecation of the old _Custom Associations_ page. Please migrate your currently defined associations in the new page.

### Other

- More and more conversions to Kotlin
- Refactor xStream to use annotations
- Rename "_Custom Folder Color_" to "_Custom Themed Color_"

## 42.0.0 (4.4.0)

### Fixes

- add missing optional underscores for some folder associations
- fix composer, husky, maven folder icons
- change pm2 icon

### Additions

- _Files_:
  - coala, parcel, distignore
  - clio and stalebot
  - lolcode, nuxt, skript, textlint, grain
  - dockercompose, spectral, mdsvex
  - bundle.properties, mybatis
- *Folders*:
  - kotlin, java
  - perl, lua
  - input/output
  - connection, nuxt, quasar, scala, vuepress, article, base, cart, home, mobile, kivy, project
  - infra
  - stencil, scala, svelte, tech, terraform, venv

## 41.1.0 (4.3.1)

### Fixes

- Fix icons not showing because of duplicate attribute.

## 41.0.0 (4.3.0)

### Fixes

- Fix accent and tinted colors not being applied during theme switch
- First attempt on trying to fix the BaseConnection NPE

### Additions

- Gauge
- Go Template
- SemGrep
- NgRx Actions, Reducers, Selectors, State
- Coconut
- DenizenScript
- Fastlane
- Dune
- Forth
- FoxPro
- OPAM
- Percy
- SML
- Gleam
- Rust Folders
- Act
- ThunderClient
- Nest dto, schema, provider, strategy
- CAP
- Hasura config
- YueScript
- Eleventy
- dialogs, to, entities folder icons
- atoms, molecules, redux, organisms folder icons
- install.md files
- workflows/ci.yml github files
- png, jpg, gif, bmp, icon files
- funding
- artisan
- robots.txt
- pictures folder associations

## 40.0.0 (4.2.0)

### Features

- Add support for optional `.` and `_` prefix for folder icons
- Make all icons bigger with the _Bigger Icons_ setting
- Add action for _Bigger Icons_

### Fixes

- Fix Bigger Icons not being applied at start

### Other

- Convert more code to Kotlin
- Upgrade dependencies
- Add Urls to assocations (for the icon generator)

## 39.0.0 (4.1.0)

### Features

- Caught up with latest UI Icons, except <https://github.com/mallowigi/a-file-icon-idea/issues/212>

### Additions

- Caught up with **Atom File Icons** and **VSCode Icons** (non exhaustive list):
  - Tea
  - Telegram
  - Tex
  - Tfsignore
  - Table Of Contents
  - Template Toolkit
  - Subtitles
  - Terser
  - Thor
  - Tipe
  - Tla
  - Tmux
  - Truffle
  - TTCN
  - Twine
  - Txl
  - Typedoc
  - Typo3
  - Db2
  - Db3
  - Udf
  - SSH
  - Kdbx
  - Passwd
  - Sassrc
  - Kojo
  - Solidity
  - Cql
  - 4GL
  - Do
  - Ihlp
  - Sthlp
  - Mata
  - Matah
  - Stylelintignore
  - Nomad
  - Noon
  - Normalize
  - NSRI
  - Nu
  - Numpy
  - NXC
  - OpenOffice
  - OCaml
  - Finder
  - Oberon
  - Obj-J
  - Octave
  - Odin
  - Ooc
  - Opa
  - OpenCL
  - OpenGL
  - OpenPolicy
  - OpenScad
  - OpenVMS
  - OpenVPN
  - Org-mode
  - Oxygene
  - Oz
  - Progress
  - Sac
  - Sage
  - Sails
  - Saltstack
  - Sas
  - Scilab
  - Scilla
  - Scratch
  - Scrutinizer
  - Secret
  - Self
  - Sencha
  - Sentry
  - Serverless
  - ServiceFabric
  - Shadowcljs
  - Shen
  - Shipit
  - Shippable
  - Sigils
  - SketchMake
  - SketchUp
  - Skipper
  - Slash
  - SnapCraft
  - Snap.svg
  - Snort
  - Snyk
  - Solidarity
  - Sophia
  - Sorbet
  - Spacemacs
  - Sqf
  - Squarespace
  - Squirrel
  - Stan
  - Stdlib
  - Storyist
  - Stylable
  - StyledComponents
  - Stylish-haskell
  - Automator
  - Bitcoin
  - Bloc
  - Buildkite
  - Cnab
  - Cubit
  - Dub
  - Dvc
  - Macosx
  - Wine
  - ApiExtractor
  - Apollo
  - Binder
  - Bitcoin
  - BlitzBasic
  - Bors
  - Bosque
  - Calva
  - Casc
  - Codemeta
  - Commitizen
  - Dafny
  - TSS
  - JsonL
  - LdJSON
  - Deps
  - Pydeps
  - Cpc
  - Python Configs
  - Shell History
  - Son
  - Rdjson
  - Ston
  - Ejson
  - More Db Associations
  - Dependabot
  - Drawio
  - Dub
  - Fabfile
  - Fabric
  - Fauna
  - Figma
  - Fthtml
  - Gitpod
  - GoReleaser
  - Gql Codegen
  - Grapher
  - Hie
  - Arm
  - Avr
  - Bison
  - CkEditor
  - Hygen
  - Imgbot
  - Mixin
  - Photorec
  - Shellcheck
  - Windi.css
  - Jscpd
  - Kaitai
  - Kibo
  - Kusto
  - Lark
  - Latino
  - Lgtm
  - Lighthouse
  - Linqpad
  - Macaulay2
  - Mermaid
  - Metapost
  - Modernweb
  - Sourcemap
  - Neon
  - Nokogiri
  - Nwscript
  - Nx
  - Pytest
  - Readthedocs
  - Ftr
  - Omnigraffle
  - Ogone
  - Openexr
  - Openzfs
  - Rsync
  - Sandbox
  - Warcraft3
  - Winui
  - Wolfram
  - Qsharp
  - Xmake
  - Rescript
  - Stitches
  - Expo
  - Testcafe
  - Tilt
  - Ufo
  - Unicode
  - W3c
  - Yamllint
  - Yandex
  - Yvm
  - Vercel
  - Detekt
  - Al
  - Apex
  - Bats
  - Bicep
  - Cddl
  - Fork
  - AmigaOS
  - Codemirror
  - Cairo
  - Codeql
  - Confluence
  - Donejs
  - Dylan
  - Dal
  - Dojo
  - Dosbox
  - Drupal
  - Dustjs
  - Deno
  - Nest Land
  - E
  - Edge
  - Elastic
  - Fossil
  - Freedos
  - Fiddle
  - Freemat
  - Asar
  - Floobits
  - Freedesktop
  - Baboon
  - Tinymce
  - Gcode
  - Spray
  - Hosts
  - Hlsl
  - Hunspell
  - Hypr
  - Haxedevelop
  - Hugo
  - Icl
  - Informix
  - Janet
  - Zorinos
  - Xubuntu
  - Zquery
  - Webp
  - Wpml
  - Wxml
  - Wxs
  - Wxss
  - Vertex
  - Vmware
  - Volt
  - Vsix
  - Unlicense
  - Teal
  - Tera
  - Tox
  - Tuc
  - Sdlang
  - Slang
  - Slice
  - Spaceengine
  - Sparql
  - SSS
  - Reactos
  - Rehype
  - Remark
  - Retext
  - Rproj
  - Rust-toolchain
  - Pipeline
  - Pddl
  - Phpcs
  - Pipeline
  - Pkgsrc
  - Precision
  - Prometheus
  - Pytyped
  - Nodemon
  - Prisma
  - DragonFlyBSD
  - ElementaryOS
  - Manjaro
  - OpenBSD
  - Openhab
  - OpenIndiana
  - OpenSolaris
  - OpenStack
  - SmartOS
  - N64
  - Nearley
  - Nix
  - Stencil
  - Xliff
  - Svnignore
  - Magit
  - Manifest
  - Matlab
  - Mlang
  - Mojolicious
  - Mongo
  - Ms-dos
  - Mson
  - Libuv
  - License.bat
  - Kite
  - JSS
  - Jsp
  - JBuiler
  - Iodine
  - Jshintignore
  - Helix
  - Helixignore
  - Homeassistant
  - Horusec
  - Haxe Develop
  - Haxelib
  - Jekyll
  - Appsemble
  - Astro
  - Avif
  - Drools
  - Dvc
  - Glitter
  - Docz Config
  - Dojorc
  - Dox
  - Emakerfile
  - Flutter Lock
  - Flutter Pacakges
  - Angular Module
  - Angular Controller
  - Angular Container Ngrx
  - Angular Page Ionic
  - Angular App Routing
  - Angular Tailwind
  - Nest Adapter
  - Nest Controller
  - Nest Decorator
  - Nest Filter
  - Nest Gateway
  - Nest Interceptor
  - Nest Guard
  - Nest Middleware
  - Nest Service
  - Nest Pipe
  - Nest Module
  - Azure Pipelines
  - Blueprint
  - Cake
  - Composer,
  - GCloud
  - Haxelib
  - Husky
  - Mjml
  - Mongo
  - Next
  - Nuget
  - Platformio
  - Redis
  - Sso
  - Vs
  - Cmake
  - Dapr
  - Debian
  - Elastic
  - Electron
  - Abc
  - Astyle

## 38.0.0 (4.0.0)

### Features

- New Setting: **Bigger Icons**
- Support for **Sync Settings** plugin. Now you can finally sync your settings between IDEs

### Additions

- Added many many more **UI Icons**:
  - Big Data Tools
  - UI Designer
  - Package Search
  - ColdFusion
  - Resharper/Rider
  - Ruby
  - Rust
  - Tailwind
  - Space
  - Swagger
  - Swift
  - Lombok
  - JavaEE
  - CodeWithMe
  - Chooser
  - Thumbnail Viewer
  - JetBrains Logos
  - Project Analysis
- New _file icons_:
  - CoffeelintIgnore
  - Csslint
  - htmlhint
  - jsbeautify
  - jscs
  - jshint
  - pythonconfig
  - yard
  - nant
  - nasm
  - ndepend
  - neko
  - neo4j
  - nessus
  - netlinx
  - netlogo
  - newrelic
  - nextflow
  - nextjs
  - nickle
  - nightwatch
  - nimble
  - nimrod
  - nit
  - nmap
  - nodemonignore
  - ninja
- New _folder icons_:
  - cypress

### Fixes

- Fix the fatal error when triggering the actions from the "Tools" menu

### Other

- Migrate to gradle.kts
- Rewrite changelog to suit the changelog standard (<https://keepachangelog.com/en/1.0.0/>)

## 37.0.0 (3.12.2)

### Other

- Support for 2021.2
- Java version update to 11
- Verification automated workflow with Github Actions
- Fix selected checkbox size

## 36.0.0 (3.12.1)

### Other

- Support for 2021.1

## 35.0.0 (3.12.0)

### Additions

- New **file icons**:
  - genstat
  - gentoo
  - gimp
  - gitcommit
  - gitmerge
  - glade
  - glide
  - gltf
  - gnome
  - golo
  - gauss
  - grammatical framework
  - glyphs
  - gn
  - gnuplot
  - gosu
  - gravit
  - greenkeeper
  - pointwise
  - snowpack

### Fixes

- Fix bundle size
- Fix bad associations

## 34.0.0 (3.11.0)

### Additions

- New **file icons**:
  - mapbox
  - markdownlint
  - materialize
  - mathjax
  - max
  - mdx
  - mediawiki
  - mercury
  - nano
  - nanoc
  - MS infopath
  - lync
  - visio
  - publisher
  - outlook
  - project
  - meson
  - metal
  - minecraft
  - minizinc
  - mirah
  - mirc
  - mkdocs
  - modelica
  - modernizr
  - modo
  - moho
  - modula2
  - modula3
  - moleculer
  - moment
  - monkey
  - reasonstudios
  - rebol
  - red2
  - redhat
  - reek
  - rneovate
  - requirejs
  - rexx
  - rhino3d
  - riemann
  - ring
  - riot2
  - robot2
  - rss
  - rstudio

## 33.0.0 (3.10.0)

### Fixes

- fix `init.py`

### Additions

- New **file icons**:
  - eclipselang
  - eagle
  - easybuild
  - ec
  - ecere
  - electron
  - email
  - emberscript
  - eq
  - esdoc
  - extjs

## 32.0.0 (3.9.0)

### Features

- Add the ability to disable associations

### Additions

- New **folder associations**:
  - ios
  - iosApp
  - androidApp
  - backend
  - desktop
  - buildSrc
  - repository
  - exception
  - usecase
- Add django associations and `eslintignore`

### Fixes

- Fix the bug with Edit/Clone associations

## 31.0.0 (3.8.0)

### Fixes

- Remove dependency to the Material Theme and add Javassist to fix the IconLoader issue.
- Fix possible NPE
- Recolored some icons

### Additions

- New **file icons**:
  - UIKit
  - Unibeautify
  - Uno
  - Urweb
  - Paket
  - Pan
  - Papyrus
  - Parrot
  - Pascal
  - Patreon
  - Pawn
  - PCD
  - Pegjs
  - Phoenix
  - Oracle
  - Phrase
  - Pickle
  - Pico8
  - Picolisp
  - Pike
  - Pinescript
  - Platform.IO
  - PM2
  - Pod
  - PgSQL
  - PogoScript
  - Pony
  - Povray
  - Powwerbuilder
  - Precommit
  - Propellet
  - PROS
  - Proselint
  - Pullapprove
  - Pure
  - PHP2
  - LabView
  - Lasso
  - Leaflet
  - Lean
  - Lefthook
  - Leiningen
  - Lekto
  - Lex
  - LFE
  - Lightwave
  - Lilypond
  - Link
  - Lime
  - Lisp
  - LLVM
  - LogTalk
  - Lolcode
  - LSL
  - Lua
  - Livescript
  - alexignore
  - boringignore
  - D3
  - darcsignore
  - darcs
  - deps
  - dockerignore
  - fossaignore
  - gitignore
  - helmignore
  - herokuignore
  - dashboard
  - dataweave
  - dbase
  - debian
  - devcontainer
  - devicetree
  - dhall
  - Dia
  - Digdag
  - DNS
  - Docbook
  - Doclets
  - Docpad
  - Docz
  - Dogescript
  - Dojo
  - Dosbox
  - Doxygen
  - Dragula
  - Drone
  - Dyalog
- Add `index.scss`, `index.css` and `index.html` to the index family
- Add more associations to markdown, manpage, manifest, maya, mercurial, mjml, mustache

## 30.0.0 (3.7.0)

### Additions

- New icons and folder associations: `public_html`, redis db
- New **UI Icons**: Checkboxes, Inlay icons, CodeWithMe, Emoji Picker, Tool Window Analyze...

### Fixes

- Pseudo-fix: Add leading slash relatively to new EAP refactor

## 29.0.0 (3.6.0)

### Additions

- Add new **UI icon sets**:
  - Spring
  - Kubernetes
  - Slim
  - Swagger
  - Sass
  - Swift
  - Rider
  - PostCSS
  - XSLT
- New **file icons**:
  - ngrx
  - RxJs
  - Protobuf
  - R
  - Swagger
  - Tapestry
- **New associations**:
  - command
  - console folders
  - public_html
  - entities
  - effects
  - stylelintrc

### Features

- Feature: **Hide Folders**
- Feature: Show Custom and Default file icons in the Commit Window and Panel
- Add more UI Icons

### Fixes

- Fix: regression issue with UI icons not disabling
- Fix: popup menus: restore active indicator

## 28.0.0 (3.5.1)

### Other

- Support for 2020.3
- Support for more UI icons

## 27.0.0 (3.5.0)

### Features

- Add new action: **Refresh Icons**. This will manually refresh all icons and reload the panes.
  - This should fix bugs such as <https://github.com/mallowigi/a-file-icon-idea/issues/93>
    and <https://github.com/mallowigi/a-file-icon-idea/issues/79>
- Reorganized icons: now icons belonging to the *Files* category and *PSI* category are separate from the rest of icons. As a result,
  toggling *UI Icons* should not affect *File Icons* and *PSI Icons* and vice-versa.
- Add icons to the **Atom Material Settings Toolbar Menu**.
- Add actions for switching between **Arrow Styles**

## 26.0.0 (3.4.0)

### Features

- New Option: "**Folder Color**" to customize Folder Colors from the current theme.
- Better detection of the current theme's accent color
- Add Checkboxes to **Accent Color** and **Folder Color** to allow customizing such colors instead of picking them from the theme

### Additions

- New **file icons**:
  - brew
  - harbour
  - holyc
  - hjson
  - hoplon
  - houndci
  - hp
  - hy
  - hyper, question

### Fixes

- Improve Hollow Folders opened files detection
- Put _Custom file associations_ under the "Atom File Icon Settings"

## 25.3.0 (3.3.3)

### Fixes

- Fixes many issues with custom associations

## 25.2.0 (3.3.2)

### Other

- Support for 2020.2 EAP

## 25.1.0 (3.3.1)

### Fixes

- Fix Psi Icons for PHP files

## 25.0.0 (3.3.0)

### Features

- The finally awaited **Custom Icon Associations** is here! This is an alpha version so it can contain bugs :)
  - Assign custom file associations and folder associations from the Settings
  - Preview Default File and Folder Associations from the Settings
  - Assign icons from your file system
  - **Important note**: most of the settings won't be applied to custom icons, so use them sparingly!

### Additions

- **New folder associations**:
  - widgets
  - elements
  - users
  - members
  - partners
  - friends
  - projects
  - ui
  - dev
  - staging
  - qa
  - prod
  - serializers
  - types
  - io
  - stdlib
  - deps
- **New file associations**:
  - `*_test.go`
  - `*_spec.go`
  - `Chart.yaml`
  - `values.yaml`
  - `helmfile.yaml`
  - scala test files
- Added `jsconfig` and `tsconfig`

### Fixes

- Fix issue with monospace colors not being persisted
- Changed color scheme of Kotlin PSI Icons, to differentiate with Java PSI Icons
- Now the _PSI Icons setting_ is dependent on the _UI Icons setting_, as this wouldn't work without it.
- And the _Hollow Folders Setting_ is dependent on the _Folder Decorations Setting_ as well.

### Other

- The project has been revamped to Kotlin! This is a huge step so please report any issues you can find :)

## 24.0.0 (3.2.0)

### Features

- Added accent color selection in the settings

### Additions

- new **UI/PSI icons**: `Scala, Ruby, Typescript`
- new _redux_ icons: `redux saga` and `redux epics`, tweaked other colors too
- new _test_ icons: ``test dart`,`test go`,`test haskell`,`test perl`,`test rust`
- switched typescript and tslint icons
- new **file icons**:
  - icomoon
  - idl
  - igor
  - imba
  - index
  - inform
  - ink
  - inkscape
  - inno
  - ioke
  - isabelle
  - jake
  - jasmine
  - jison
  - jolie
  - json5
  - jsonld
  - jsonnet
  - junos
- new/updated **folder icons**:
  - acre
  - agda
  - alacritty
  - app
  - appstore
  - arttext
  - atom
  - aurelia
  - bazaar
  - cabal
  - chef
  - client
  - cluster
  - container
  - content
  - controllers
  - coverage
  - cvs
  - messages,
  - viewmodel
  - deno
  - dependabot
  - devcontainer
  - dropbox
  - gitlab
  - istanbul
  - yarn
  - ruby
  - mercurial
  - meteor
  - svn
  - textmate
  - vagrant
  - vim
  - svg
  - firebase
  - xcassets
  - glyph

### Fixes

- Try to fix the weird border at start
- Fix wrong associations

## 23.0.0 (3.1.0)

### Additions

- **File icons**:
  - walt
  - watchman
  - wdl
  - webgl
  - owl
  - webvtt
  - wenyan
  - wget
  - wix
  - wordpress
  - workbox
  - wurst
  - x10
  - x11
  - xmos
  - xojo
  - xpages
  - xproc
  - xtend
  - yara
  - yorick
  - yui
  - yasm
  - zbrush
  - zeit
  - zenscript
  - zig
  - zilog
  - zimpl
  - zork
  - awk
  - bazaar
  - brewfile
  - hitachi
  - intel
  - vax
  - kerboscript
  - keybase
  - keynote
  - kicad
  - kitchenci
  - kml
  - knime
  - kotlin
  - knockout
  - krl
  - kubernetes
  - q
  - qasm
  - qlikview
  - qt
  - quasar
- New angular icon: `interceptor`
- New redux icons: `saga` and `selector`
- New pattern: `main.js` is now associated with nodejs
- Add `cron/scheduler` folder icons

## 22.0.0 (3.0.0)

### Other

- You can now preview icons at <https://github.com/mallowigi/a-file-icon-idea> !
- You can now get the list of available associations at <http://www.material-theme.com/docs/reference/associations/>
  and <http://www.material-theme.com/docs/reference/folder_associations/> !
- Extracted icons to its own repository so it can be used with multiple projects
- Optimized icons (reduce icons size, set colors in paths, etc)
  - Also the icons look much more like the Atom original plugin ones
- Added fileNames in associations, to be used with the examples generator
- Added colors in associations, for use with the font generator
- Update UI Icons with latest icons

### Additions

- **New/Updated UI Icons**:
  - Ant
  - Haml
  - Handlebars
  - DataGrip
  - JavaScript
  - Kotlin
  - DevKit
  - Dart
  - Docker
- **New icons**:
  - 4d
  - agda
  - alpine linux
  - analytica
  - adobe animate
  - ansible
  - antwar
  - aplus
  - buck
  - build boot
  - caddy
  - caffe
  - caffe2
  - cakefile
  - carthage
  - chai
  - chapel
  - chartjs
  - cheetah
  - chocolatey
  - cpp
  - csharp
  - cdf
  - chrome
  - chuck
  - circuit
  - cirru
  - clarion
  - clean
  - click
  - clips
  - closuretpl
  - cloudfoundry
  - cocoapods
  - codacy
  - codeclimate
  - cokekit
  - codeship
  - conan
  - conda
  - conll
  - coq
  - corel
  - coveralls
  - cp
  - cpan
  - credits
  - creole
  - crowdin
  - csound
  - cuneiform
  - curl
  - curry
  - cwl
  - collada
  - nvidia
  - fabric
  - factor
  - falcon
  - fancy
  - fantom
  - fexl
  - fbx
  - faust
  - fasta
  - finaldraft
  - firebase bolt
  - firefox
  - flask
  - flutter
  - flux
  - font bitmap
  - fontforge
  - fossa
  - fountain
  - fanca
  - frege
  - fuel ux
  - fusebox
  - futhark
  - JetBrains Theme Files
- *Update icon associations*:
  - actionscript
  - ansible
  - antlr
  - applescript
  - asciidoc
  - asm
  - atom
  - atoum
  - babel
  - backbone
  - behat
  - bison
  - bootstrap
  - bower
  - cabal
  - c
  - composer.lock
  - chef
  - credits
  - csharp
  - cypress
  - todo
  - finder
  - firebase
  - flash
  - fortran
  - gem
  - archives
  - audio
  - video

## 21.0.0 (2.10.1)

### Features

- Add new 2020.1 UI Icons

### Additions

- New **folder associations**: bin and units

### Fixes

- Fix issue with _Arrow Colors_ being black in Darcula
- Fix issue with _Plugins_ labels being black in Darcula

## 20.0.0 (2.10.0)

### Features

- Restore the **Accent Color** function to colorize icons with the Accent color (defined from Material Theme, or from the current active tab
  indicator color)

### Additions

- Add `bz2`, `xar`, `egg` and `sit` to "Archive" file association
- Add `sql/mysql/pgsql` folder

### Fixes

- Fix issue where arrows style were not persisted
- Fix Kotlin icons being unaffected by PSI File Icons setting
- Make Icon Settings "dumb aware" (not affected by the indexing process)

## 19.0.0 (2.9.0)

### Features

- New feature: **Arrows Style**
- New pattern: `angular controller`

### Fixes

- Fix issue with icons not being applied on start

### Other

- Add missing icons since Nov 2019

## 18.0.0 (2.8.1)

### Other

- Support for 2020.1

## 17.0.0 (2.8.0)

### Additions

- New **File Icons**:
  - 1c
  - 3dmodel
  - 3dsmax
  - abap
  - abif
  - acre
  - advpl
  - affectscript
  - affinity
  - alacritty
  - alex
  - alloy
  - ampl
  - amusewiki
  - angelscript
  - animestudio
  - ant
  - apache
  - apl
  - appcelerator
  - arc
  - archlinux
  - asymptote
  - atoum
  - ats
  - audacity
  - augeas
  - avro
  - backbone
  - bnf
  - bem
  - bibtext
  - biml
  - bintray
  - blender
  - bluespec
  - boo
  - bootstrap
  - brakeman
  - broccoli
  - brotli
  - browsersync
  - brunch
  - byond
  - gnu

### Features

- New Feature: **Hide File Icons**
- New Feature: **Hollow Directories**

## 16.0.0 (2.7.0)

### Additions

- New **file icons**:
  - Cargo
  - Codecov
  - codeowners
  - cypress
  - cython
  - gridsome
  - netlify
  - pnpm
  - posthtml
  - sapper
  - svelte-config
  - uml
  - v
  - vala
- New **folder icons**:
  - events
  - gulp
  - json
  - netlify
  - relay

### Other

- Sync with new UI Icons

## 15.0.0 (2.6.1)

### Other

- Support for 2019.3 EAP

## 14.0.0 (2.6.0)

### Additions

- New **File Icons**:
  - edge
  - autoit
  - azure
  - bithound
  - blink
  - bucklescript
  - buildkite
  - certificate
  - commitlint
  - credits
  - history
  - graphcoo
  - hel
  - istanbu
  - ke
  - kiv
  - li
  - livescrip
  - markoj
  - md
  - merli
  - min
  - moonscrip
  - mxm
  - nest
  - houdini
  - no
  - nunjuck
  - prism
  - processin
  - restq
  - sa
  - sequeliz
  - sw
  - unit
  - velocit
  - v
  - webassembl
  - webhin
  - wep
  - yang
- New **Folder Icons**:
  - ci
  - class
  - container
  - content
  - css
  - delta
  - dump
  - error
  - examples
  - flow
  - helper
  - modals
  - maps
  - pipe
  - prisma
  - private
  - stack
  - utils
  - vm

### Other

- Sync with Material Icons

## 13.0.0 (2.5.0)

### Additions

- New Icons and associations

### Other

- Sync with Material Icons

## 12.0.0 (2.4.0)

### Other

- Support for 2019.2
- Sync with Material Icons

## 11.0.0 (2.3.0)

### Features

- Add light equivalents of icons
- Update new icons: Resharper (Rider)
- Sync with Material Icons

### Fixes

- Fix errors

## 10.0.0 (2.2.0)

### Features

- New setting: **PSI Icons**. Replaces icons about program structure: classes, interfaces, methods, enums etc.
- Import last set of UI Icons from the Material Theme

### Other

- Update for 2019.1

## 9.0.0 (2.1.0)

### Features

- Add Monochrome Icons' tint color selection

### Additions

- New **folder icons**:
  - guard
  - providers
  - animations
  - grunt
  - icons
  - e2e
  - custom
  - rules
  - screens
  - storybook
  - stylus
  - syntax
  - security
  - meta-inf
  - fixtures
  - channels
  - concerns
  - support
  - features
  - fabricators
  - nyc
  - reviews
- New **file icons**:
  - ANTLR
  - brainfuck
  - cobol
  - delphi
  - eiffel
  - fortran
  - idris
  - io
  - j
  - lerna
  - postscript
  - prolog
  - racket
  - red
  - supercollider
  - scheme
  - terraform
  - test-react
  - turing
  - toml

### Fixes

- Fix UI Icons setting needing the IDE to be restarted
- Fix settings not being persisted
- Add more contrast to monochrome icons
- Fix some directories icons' contrast between the directory and the icon

## 8.0.0 (2.0.0)

### Features

- Atom File Icons has now the complete UI Icons feature, allowing you to replace IntelliJ icons with Material Icons
- New Option: **Monochrome Icons**

## 7.0.0 (1.6.1)

### Fixes

- Fix fatal error

## 6.0.0 (1.6.0)

### Additions

- New **file icons**:
  - Jenkins
  - Rspec
  - Rubocop
- New **folder icons**:
  - android
  - deploy
  - api
  - archives
  - config
  - constants
  - core
  - download
  - env
  - exclude
  - functions
  - generated
  - hooks
  - ios
  - include
  - jinja
  - job
  - keys
  - layouts
  - mailers
  - meta
  - middleware
  - notification
  - other
  - packages
  - posts
  - react
  - resourceIOS
  - routes
  - scripts
  - server
  - serverless
  - shared
  - sublime
  - tasks
  - themes
  - utils
  - upload
  - vendors
  - views
  - vue

## 5.0.0 (1.5.0)

### Additions

- New **file icons**:
  - Arduino
  - Assembly
  - Authors
  - Ballerina
  - Crystal
  - CSSMap
  - Dotjs
  - DTS
  - Favicon
  - Firebase
  - Flash
  - Gatsby
  - Gemfile
  - Po
  - JSMap
  - MJML
  - Nimble
  - Raml
  - Razor
  - Redux Actions/Stores/Reducers
  - Smarty
  - Solidity
  - Sonar
  - Stencil
  - Storybook
  - Wallaby
- New **folder icons**:
  - benchmarks
  - coverage
  - controllers
  - debug
  - excluded
  - expo
  - jinja
  - less
  - maven
  - messages
  - models
  - plugin
  - python
  - react
  - redux
  - routes
  - scripts
  - sublime
  - sync
  - tasks

## 4.0.0 (1.4.0)

### Other

- Convert icons to SVG
- Add more system UI icons

## 3.0.0 (1.3.0)

### Features

- Add **settings page** to control which components to enable or disable.
  - Components: **File Icons**, **Directory Icons** and **UI Icons** (experimental)

## 2.0.0 (1.2.0)

### Features

- Add **folder icons** feature
- Add more UI icons

## 1.2.0 (1.1.0)

### Features

- Add PHPStorm and PyCharm files and plugin support
- Add "nodes" icons for various file trees

### Additions

- New icons
  - Github Code of conduct, Github Contributing, Commit message convention, Github Template
  - README
  - Prefs
  - Atom files
  - Angular component, service, directive, guard, pipe, routing, resolver
  - Autohotkey
  - API Blueprint
  - Appveyor
  - Java Beans
  - Browserslist
  - Cabal
  - CNAME
  - Compass files
  - C++
  - Dockerignore
  - Doxygen
  - Dylib
  - Eslintignore
  - MAC OSX files
  - Flow Config
  - Ghostscript
  - Godot
  - Gradlew
  - H files
  - Adobe Indesign
  - Jekyll config.yml
  - jQuery
  - Makefile
  - Markdown
  - Manpage
  - Mathematica
  - Maven pom.xml
  - Maya
  - Mocha
  - Nib
  - NPM package.lock
  - NVM
  - OpenOffice
  - Objective C
  - Patch files
  - Phalcon
  - PostCSS Config
  - Prettier
  - Powershell
  - ReasonML
  - Restructured
  - Robot
  - RVM
  - Spring
  - Tern
  - Tomcat
  - Travis
  - VHDL
  - Webpack
  - XCode
  - Yarn files
  - Minified javascripts

### Fixes

- make it DumbAware

### Other

- Add markdown to html for changelog
- add gradle.properties for easy installing

## 1.0.0 (1.0.0)

### Other

- First commit, migrated from the Material Theme UI
