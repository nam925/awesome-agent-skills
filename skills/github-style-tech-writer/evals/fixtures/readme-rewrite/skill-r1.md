# cross-spawn

[![NPM version][npm-image]][npm-url] [![Downloads][downloads-image]][npm-url] [![Build Status][ci-image]][ci-url] [![Build status][appveyor-image]][appveyor-url]

[npm-url]:https://npmjs.org/package/cross-spawn
[downloads-image]:https://img.shields.io/npm/dm/cross-spawn.svg
[npm-image]:https://img.shields.io/npm/v/cross-spawn.svg
[ci-url]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml
[ci-image]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml/badge.svg
[appveyor-url]:https://ci.appveyor.com/project/satazor/node-cross-spawn
[appveyor-image]:https://img.shields.io/appveyor/ci/satazor/node-cross-spawn/master.svg

`cross-spawn` is a cross-platform, drop-in replacement for Node.js `spawn` and `spawnSync`.

## About cross-spawn

On Windows, Node.js `spawn` has these problems:

* It ignores [PATHEXT](https://github.com/joyent/node/issues/2318).
* It does not support [shebangs](https://en.wikipedia.org/wiki/Shebang_(Unix)).
* It fails on commands that contain [spaces](https://github.com/nodejs/node/issues/7367).
* It fails on commands with POSIX relative paths, such as `./my-folder/my-executable`.
* It mishandles command shims (files in `node_modules/.bin/`): arguments with quotes and parentheses cause an [invalid syntax error](https://github.com/moxystudio/node-cross-spawn/blob/e77b8f22a416db46b6196767bcd35601d7e11d54/test/index.test.js#L149). See [issue #82](https://github.com/moxystudio/node-cross-spawn/issues/82).
* It does not support `options.shell` on Node.js earlier than v4.8.

`cross-spawn` handles all of these. Other modules, such as [win-spawn](https://github.com/ForbesLindesay/win-spawn), try to solve them but are broken or escape shell arguments incorrectly.

## Installation

Install the version that matches your Node.js version.

| Node.js version | Command |
| --- | --- |
| 8 and later | `npm install cross-spawn` |
| 7 and earlier | `npm install cross-spawn@6` |

## Usage

Call `cross-spawn` exactly as you call Node.js [`spawn`](https://nodejs.org/api/child_process.html#child_process_child_process_spawn_command_args_options) or [`spawnSync`](https://nodejs.org/api/child_process.html#child_process_child_process_spawnsync_command_args_options).

```js
const spawn = require('cross-spawn');

// Spawn NPM asynchronously
const child = spawn('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });

// Spawn NPM synchronously
const result = spawn.sync('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });
```

## Caveats

### Using `options.shell` instead of `cross-spawn`

From Node.js v4.8, `spawn` has a `shell` option that runs commands inside a shell. This option fixes the [PATHEXT](https://github.com/joyent/node/issues/2318) issue, but:

* Node.js earlier than v4.8 does not support it.
* You must escape the command and arguments yourself. This is error-prone, especially with user input.
* It leaves most of the other issues in [About cross-spawn](#about-cross-spawn) unresolved.

To spawn a command across platforms, use `cross-spawn` instead of the `shell` option.

### `options.shell` support

`cross-spawn` adds `options.shell` support to Node.js earlier than v4.8, but when you set `options.shell`, `cross-spawn` turns off all its enhancements. It does not escape the command or its arguments, and it does not support shebangs.

This matches Node.js behavior and is by design: if you use `options.shell`, you probably target a specific platform and do not want `cross-spawn` to change your command.

### Shebang support

On Windows, `cross-spawn` supports only shebangs of the form `#!/usr/bin/env PROGRAM`, where `PROGRAM` is a program name with no arguments. To improve shebang support, open a pull request.

Always test your code on Windows.

## Tests

To run the tests:

```shell
npm test
```

To rerun the tests on every change during development:

```shell
npm test -- --watch
```

## License

Released under the [MIT License](https://www.opensource.org/licenses/mit-license.php).
