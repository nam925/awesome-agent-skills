# on-finished

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Coverage Status][coveralls-image]][coveralls-url]

Use on-finished to execute a callback when an HTTP request closes, finishes, or errors.

## Installing on-finished

on-finished is a Node.js module available through the npm registry. Install it with the `npm install` command.

```shell
npm install on-finished
```

For more information, see [Node.js](https://nodejs.org/en/), [npm registry](https://www.npmjs.com/), and [`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally).

## Example

The following code makes sure that file descriptors are always closed once the response finishes.

```js
var destroy = require('destroy')
var fs = require('fs')
var http = require('http')
var onFinished = require('on-finished')

http.createServer(function onRequest (req, res) {
  var stream = fs.createReadStream('package.json')
  stream.pipe(res)
  onFinished(res, function () {
    destroy(stream)
  })
})
```

## API reference

Load the module with `require`.

```js
var onFinished = require('on-finished')
```

### `onFinished(res, listener)`

Attaches a listener that runs when the response finishes. Use it to close things associated with the response, such as open files.

* The listener is invoked only once, when the response finishes.
* If the response has already finished, the listener is invoked.
* If the response finished with an error, the first argument contains the error.
* The listener is invoked as `listener(err, res)`.

<!-- eslint-disable handle-callback-err -->

```js
onFinished(res, function (err, res) {
  // clean up open fds, etc.
  // err contains the error if request error'd
})
```

### `onFinished(req, listener)`

Attaches a listener that runs when the request finishes. Use it to know when to continue after reading the data.

* The listener is invoked only once, when the request finishes.
* If the request has already finished, the listener is invoked.
* If the request finished with an error, the first argument contains the error.
* The listener is invoked as `listener(err, req)`.

<!-- eslint-disable handle-callback-err -->

```js
var data = ''

req.setEncoding('utf8')
req.on('data', function (str) {
  data += str
})

onFinished(req, function (err, req) {
  // data is read unless there is err
})
```

### `onFinished.isFinished(res)`

Determines if `res` is already finished. Use it to check whether the response has already finished, so you can avoid starting certain operations.

### `onFinished.isFinished(req)`

Determines if `req` is already finished. Use it to check whether the request has already finished, so you can avoid starting certain operations.

## Known issues with special Node.js requests

Because of limitations in the Node.js interface, on-finished considers HTTP `CONNECT` requests and HTTP `Upgrade` requests "finished" immediately.

### HTTP `CONNECT` method

RFC 7231, section 4.3.6, defines the `CONNECT` method:

> The CONNECT method requests that the recipient establish a tunnel to
> the destination origin server identified by the request-target and,
> if successful, thereafter restrict its behavior to blind forwarding
> of packets, in both directions, until the tunnel is closed.  Tunnels
> are commonly used to create an end-to-end virtual connection, through
> one or more proxies, which can then be secured using TLS (Transport
> Layer Security, [RFC5246]).

In Node.js, these request objects come from the `'connect'` event on the HTTP server.

When you use on-finished on an HTTP `CONNECT` request, the request is considered "finished" immediately, due to limitations in the Node.js interface. If the `CONNECT` request contains a request entity, the request is considered "finished" even before the entity has been read.

Node.js has no response object for a `CONNECT` request, so on-finished does not support one.

### HTTP `Upgrade` request

RFC 7230, section 6.1, defines the `Upgrade` header:

> The "Upgrade" header field is intended to provide a simple mechanism
> for transitioning from HTTP/1.1 to some other protocol on the same
> connection.

In Node.js, these request objects come from the `'upgrade'` event on the HTTP server.

When you use on-finished on an HTTP request with an `Upgrade` header, the request is considered "finished" immediately, due to limitations in the Node.js interface. If the `Upgrade` request contains a request entity, the request is considered "finished" even before the entity has been read.

Node.js has no response object for an `Upgrade` request, so on-finished does not support one.

## License

on-finished uses the [MIT](LICENSE) license.

[ci-image]: https://badgen.net/github/checks/jshttp/on-finished/master?label=ci
[ci-url]: https://github.com/jshttp/on-finished/actions/workflows/ci.yml
[coveralls-image]: https://badgen.net/coveralls/c/github/jshttp/on-finished/master
[coveralls-url]: https://coveralls.io/r/jshttp/on-finished?branch=master
[node-image]: https://badgen.net/npm/node/on-finished
[node-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://badgen.net/npm/dm/on-finished
[npm-url]: https://npmjs.org/package/on-finished
[npm-version-image]: https://badgen.net/npm/v/on-finished
