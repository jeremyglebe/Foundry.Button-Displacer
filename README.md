# Drowsy's Button Displacer

Customize the position of various control buttons (or just replace them with Macros!) and declutter your UI.

## Installation

In Foundry VTT, open **Add-on Modules**, choose **Install Module**, and paste this manifest URL:

```text
https://github.com/jeremyglebe/Foundry.Button-Displacer/releases/latest/download/module.json
```

The manifest URL becomes available after the first GitHub release is published. Before then, it may
return a not-found response even though this repository already exists.

## Compatibility

- Module ID: `fvtt-button-displacer`
- Current version: `0.0.3`
- Foundry VTT: minimum 14, verified 14
- Required systems: none declared

## Links

- [Latest release](https://github.com/jeremyglebe/Foundry.Button-Displacer/releases/latest)
- [Foundry manifest](https://github.com/jeremyglebe/Foundry.Button-Displacer/releases/latest/download/module.json)
- [Public artifact repository](https://github.com/jeremyglebe/Foundry.Button-Displacer)

## Repository Contents

This public repository contains built, installable module artifacts. Development source, private
notes, and local tooling belong in the separate source repository.

```text
.
├── .github/workflows/release.yml  Packages tagged releases
├── lang/                          Compiled localization files, when present
├── packs/                         Compiled Foundry compendiums, when declared
├── scripts/                       Browser-ready module JavaScript
├── styles/                        Compiled module styles
├── module.json                    Foundry module manifest
└── README.md                      Installation and compatibility information
```

Do not edit generated scripts, styles, packs, or `module.json` directly in this repository. They are
replaced from the private source build during release preparation.
