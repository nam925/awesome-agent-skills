# cross-spawn

[![NPM version][npm-image]][npm-url] [![Downloads][downloads-image]][npm-url] [![Build Status][ci-image]][ci-url] [![Build status][appveyor-image]][appveyor-url]

[npm-url]:https://npmjs.org/package/cross-spawn
[downloads-image]:https://img.shields.io/npm/dm/cross-spawn.svg
[npm-image]:https://img.shields.io/npm/v/cross-spawn.svg
[ci-url]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml
[ci-image]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml/badge.svg
[appveyor-url]:https://ci.appveyor.com/project/satazor/node-cross-spawn
[appveyor-image]:https://img.shields.io/appveyor/ci/satazor/node-cross-spawn/master.svg

A cross-platform drop-in replacement for Node's `spawn` and `spawnSync`.

## Installation

| Node.js version | Command                       |
| --------------- | ----------------------------- |
| 8 and up        | `npm install cross-spawn`     |
| 7 and under     | `npm install cross-spawn@6`   |

## Why

Node's `spawn` has several problems on Windows:

- It ignores [PATHEXT](https://github.com/joyent/node/issues/2318).
- It does not support [shebangs](https://en.wikipedia.org/wiki/Shebang_(Unix)).
- It has problems running commands with [spaces](https://github.com/nodejs/node/issues/7367).
- It has problems running commands with POSIX relative paths (e.g. `./my-folder/my-executable`).
- It has an [issue](https://github.com/moxystudio/node-cross-spawn/issues/82) with command shims (files in `node_modules/.bin/`): arguments containing quotes and parentheses cause an [invalid syntax error](https://github.com/moxystudio/node-cross-spawn/blob/e77b8f22a416db46b6196767bcd35601d7e11d54/test/index.test.js#L149).
- There is no `options.shell` support on Node `<v4.8`.

`cross-spawn` handles all of these correctly. Other modules that attempt the same, such as [win-spawn](https://github.com/ForbesLindesay/win-spawn), are either broken or escape shell arguments incorrectly.

## Usage

Use it exactly like Node's [`spawn`](https://nodejs.org/api/child_process.html#child_process_child_process_spawn_command_args_options) or [`spawnSync`](https://nodejs.org/api/child_process.html#child_process_child_process_spawnsync_command_args_options):

```js
const spawn = require('cross-spawn');

// Spawn NPM asynchronously
const child = spawn('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });

// Spawn NPM synchronously
const result = spawn.sync('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });
```

## Caveats

### `options.shell` is not a substitute for `cross-spawn`

Since Node `v4.8`, `spawn` has a `shell` option that runs commands inside a shell. It fixes the [PATHEXT](https://github.com/joyent/node/issues/2318) issue, but:

- It isn't supported on Node `<v4.8`.
- You must escape the command and arguments yourself, which is error-prone, especially with user input.
- Many of the other issues listed under [Why](#why) remain unresolved.

If you use `shell` to spawn commands cross-platform, use `cross-spawn` instead. You have been warned.

### `options.shell` disables `cross-spawn`'s enhancements

`cross-spawn` adds `options.shell` support to Node `<v4.8`, but when `options.shell` is used, all of `cross-spawn`'s enhancements are disabled.

This mirrors Node's behavior: the command and arguments are not escaped automatically, and shebangs are not supported. This is intentional — if you use `options.shell`, you are probably targeting a specific platform and don't want `cross-spawn` getting in the way.

### Shebang support is limited

On Windows, `cross-spawn` only supports shebangs of the form `#!/usr/bin/env <program>`, where `<program>` has no arguments. Pull requests improving this are welcome.

Always test your code on Windows!

## Tests

```sh
npm test              # run the test suite
npm test -- --watch   # watch mode, for development
```

## License

Released under the [MIT License](https://www.opensource.org/licenses/mit-license.php).
