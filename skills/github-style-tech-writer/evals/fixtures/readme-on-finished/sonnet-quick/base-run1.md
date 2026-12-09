# on-finished

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Coverage Status][coveralls-image]][coveralls-url]

`on-finished` runs a callback when an HTTP request or response closes, finishes, or errors.

## Installing

`on-finished` is a [Node.js](https://nodejs.org/en/) module available through the [npm registry](https://www.npmjs.com/). To install it, use the [`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally).

```sh
npm install on-finished
```

## Using the API

Import the module:

```js
var onFinished = require('on-finished')
```

### `onFinished(res, listener)`

Attaches a listener that runs when a response finishes. Use it to close resources associated with the response, such as open files.

The listener runs only once. If the response finishes with an error, the first argument contains the error. If the response has already finished, the listener runs immediately.

The listener is invoked as `listener(err, res)`.

<!-- eslint-disable handle-callback-err -->

```js
onFinished(res, function (err, res) {
  // clean up open fds, etc.
  // err contains the error if request error'd
})
```

### `onFinished(req, listener)`

Attaches a listener that runs when a request finishes. Use it to know when to continue after reading the request data.

The listener runs only once. If the request finishes with an error, the first argument contains the error. If the request has already finished, the listener runs immediately.

The listener is invoked as `listener(err, req)`.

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

Returns whether `res` has already finished. Use it to avoid starting operations when the response has already finished.

### `onFinished.isFinished(req)`

Returns whether `req` has already finished. Use it to avoid starting operations when the request has already finished.

## Special Node.js requests

Node.js exposes some requests differently from standard HTTP requests. This section describes how `on-finished` handles them.

### HTTP `CONNECT` requests

[RFC 7231, section 4.3.6](https://datatracker.ietf.org/doc/html/rfc7231#section-4.3.6) defines the `CONNECT` method:

> The CONNECT method requests that the recipient establish a tunnel to
> the destination origin server identified by the request-target and,
> if successful, thereafter restrict its behavior to blind forwarding
> of packets, in both directions, until the tunnel is closed.  Tunnels
> are commonly used to create an end-to-end virtual connection, through
> one or more proxies, which can then be secured using TLS (Transport
> Layer Security, [RFC5246]).

In Node.js, these request objects come from the `'connect'` event on the HTTP server.

Because of limitations in the Node.js interface, `on-finished` considers an HTTP `CONNECT` request finished immediately. If the `CONNECT` request contains a request entity, the module considers the request finished even before the entity has been read.

Node.js has no response object for a `CONNECT` request, so `on-finished` doesn't support one.

### HTTP `Upgrade` requests

[RFC 7230, section 6.1](https://datatracker.ietf.org/doc/html/rfc7230#section-6.1) defines the `Upgrade` header:

> The "Upgrade" header field is intended to provide a simple mechanism
> for transitioning from HTTP/1.1 to some other protocol on the same
> connection.

In Node.js, these request objects come from the `'upgrade'` event on the HTTP server.

Because of limitations in the Node.js interface, `on-finished` considers an HTTP request with an `Upgrade` header finished immediately. If the `Upgrade` request contains a request entity, the module considers the request finished even before the entity has been read.

Node.js has no response object for an `Upgrade` request, so `on-finished` doesn't support one.

## Example

The following example closes file descriptors when the response finishes.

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

## License

[MIT](LICENSE)

[ci-image]: https://badgen.net/github/checks/jshttp/on-finished/master?label=ci
[ci-url]: https://github.com/jshttp/on-finished/actions/workflows/ci.yml
[coveralls-image]: https://badgen.net/coveralls/c/github/jshttp/on-finished/master
[coveralls-url]: https://coveralls.io/r/jshttp/on-finished?branch=master
[node-image]: https://badgen.net/npm/node/on-finished
[node-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://badgen.net/npm/dm/on-finished
[npm-url]: https://npmjs.org/package/on-finished
[npm-version-image]: https://badgen.net/npm/v/on-finished
