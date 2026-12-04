# cross-spawn

[![NPM version][npm-image]][npm-url] [![Downloads][downloads-image]][npm-url] [![Build Status][ci-image]][ci-url] [![Build status][appveyor-image]][appveyor-url]

[npm-url]:https://npmjs.org/package/cross-spawn
[downloads-image]:https://img.shields.io/npm/dm/cross-spawn.svg
[npm-image]:https://img.shields.io/npm/v/cross-spawn.svg
[ci-url]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml
[ci-image]:https://github.com/moxystudio/node-cross-spawn/actions/workflows/ci.yaml/badge.svg
[appveyor-url]:https://ci.appveyor.com/project/satazor/node-cross-spawn
[appveyor-image]:https://img.shields.io/appveyor/ci/satazor/node-cross-spawn/master.svg

`cross-spawn` is a cross-platform drop-in replacement for Node.js `spawn` and `spawnSync`.

## About cross-spawn

On Windows, Node.js `spawn` has these problems:

* It ignores [PATHEXT](https://github.com/joyent/node/issues/2318).
* It does not support [shebangs](https://en.wikipedia.org/wiki/Shebang_(Unix)).
* It fails on commands that contain [spaces](https://github.com/nodejs/node/issues/7367).
* It fails on commands with POSIX relative paths, such as `./my-folder/my-executable`.
* It fails on command shims (files in `node_modules/.bin/`) when arguments contain quotes or parentheses, and returns an [invalid syntax error](https://github.com/moxystudio/node-cross-spawn/blob/e77b8f22a416db46b6196767bcd35601d7e11d54/test/index.test.js#L149). For more information, see [issue #82](https://github.com/moxystudio/node-cross-spawn/issues/82).
* It has no `options.shell` support in Node.js versions earlier than 4.8.

`cross-spawn` handles all of these correctly. Other modules, such as [win-spawn](https://github.com/ForbesLindesay/win-spawn), try to solve the same problems, but they are broken or escape shell arguments incorrectly.

## Installation

For Node.js 8 and later, run:

```shell
npm install cross-spawn
```

For Node.js 7 and earlier, run:

```shell
npm install cross-spawn@6
```

## Usage

Use `cross-spawn` exactly as you use Node.js [`spawn`](https://nodejs.org/api/child_process.html#child_process_child_process_spawn_command_args_options) or [`spawnSync`](https://nodejs.org/api/child_process.html#child_process_child_process_spawnsync_command_args_options).

```js
const spawn = require('cross-spawn');

// Spawn NPM asynchronously
const child = spawn('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });

// Spawn NPM synchronously
const result = spawn.sync('npm', ['list', '-g', '-depth', '0'], { stdio: 'inherit' });
```

## Caveats

### Using `options.shell` instead of `cross-spawn`

Node.js 4.8 and later have a `shell` option for `spawn` that runs commands inside a shell. This option fixes the [PATHEXT](https://github.com/joyent/node/issues/2318) problem, but:

* It is not supported in Node.js versions earlier than 4.8.
* You must escape the command and arguments yourself. This is error-prone, especially with user input.
* It leaves the other problems listed in [About cross-spawn](#about-cross-spawn) unsolved.

To spawn commands across platforms, use `cross-spawn` instead of the `shell` option.

### `options.shell` support

`cross-spawn` adds `options.shell` support to Node.js versions earlier than 4.8. When you set `options.shell`, `cross-spawn` turns off all of its enhancements: it does not escape the command or its arguments, and it does not support shebangs.

This matches Node.js behavior and is by design. If you use `options.shell`, you probably target a specific platform and do not want `cross-spawn` to change your command.

### Shebang support

`cross-spawn` supports shebangs on Windows only in the form `#!/usr/bin/env PROGRAM`, where `PROGRAM` is a program name with no arguments. To improve shebang support, open a pull request.

> [!NOTE]
> Always test your code on Windows.

## Tests

To run the tests, use:

```shell
npm test
```

To rerun the tests on every change during development, use:

```shell
npm test -- --watch
```

## License

Released under the [MIT License](https://www.opensource.org/licenses/mit-license.php).
