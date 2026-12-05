# on-finished

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Coverage Status][coveralls-image]][coveralls-url]

Execute a callback when an HTTP request closes, finishes, or errors.

## Getting started

on-finished is a Node.js module available through the npm registry. For more information, see [Node.js](https://nodejs.org/en/) and the [npm registry](https://www.npmjs.com/).

1. Install on-finished with the `npm install` command. For more information, see [the `npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally).

   ```shell
   npm install on-finished
   ```

1. Load the module in your code.

   ```javascript
   var onFinished = require('on-finished')
   ```

## API reference

The on-finished module provides one function for attaching listeners and one function for checking whether a request or response has already finished.

### `onFinished(res, listener)`

Attaches a listener that waits for the response to finish.

* The listener is invoked only once, when the response finishes.
* If the response finishes with an error, the first argument contains the error.
* If the response has already finished, the listener is invoked.

Use a listener on the end of a response to close anything associated with the response, such as open files.

The listener is invoked as `listener(err, res)`.

<!-- eslint-disable handle-callback-err -->

```javascript
onFinished(res, function (err, res) {
  // clean up open fds, etc.
  // err contains the error if request error'd
})
```

### `onFinished(req, listener)`

Attaches a listener that waits for the request to finish.

* The listener is invoked only once, when the request finishes.
* If the request finishes with an error, the first argument contains the error.
* If the request has already finished, the listener is invoked.

Use a listener on the end of a request to know when to continue after reading the data.

The listener is invoked as `listener(err, req)`.

<!-- eslint-disable handle-callback-err -->

```javascript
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

Determines if `res` is already finished. Use it to check whether the response has already finished, so you do not start certain operations.

### `onFinished.isFinished(req)`

Determines if `req` is already finished. Use it to check whether the request has already finished, so you do not start certain operations.

## Special Node.js requests

Due to limitations in the Node.js interface, on-finished considers two kinds of request "finished" immediately: HTTP `CONNECT` requests and HTTP requests with an `Upgrade` header.

### HTTP `CONNECT` method

The meaning of the `CONNECT` method from RFC 7231, section 4.3.6:

> The CONNECT method requests that the recipient establish a tunnel to
> the destination origin server identified by the request-target and,
> if successful, thereafter restrict its behavior to blind forwarding
> of packets, in both directions, until the tunnel is closed.  Tunnels
> are commonly used to create an end-to-end virtual connection, through
> one or more proxies, which can then be secured using TLS (Transport
> Layer Security, [RFC5246]).

In Node.js, these request objects come from the `'connect'` event on the HTTP server.

When you use on-finished on an HTTP `CONNECT` request, the request is considered "finished" immediately, due to limitations in the Node.js interface. If the `CONNECT` request contains a request entity, the request is considered "finished" even before it has been read.

Node.js has no response object for a `CONNECT` request, so on-finished does not support one.

### HTTP `Upgrade` request

The meaning of the `Upgrade` header from RFC 7230, section 6.1:

> The "Upgrade" header field is intended to provide a simple mechanism
> for transitioning from HTTP/1.1 to some other protocol on the same
> connection.

In Node.js, these request objects come from the `'upgrade'` event on the HTTP server.

When you use on-finished on an HTTP request with an `Upgrade` header, the request is considered "finished" immediately, due to limitations in the Node.js interface. If the `Upgrade` request contains a request entity, the request is considered "finished" even before it has been read.

Node.js has no response object for an `Upgrade` request, so on-finished does not support one.

## Example: closing file descriptors when a response finishes

The following code ensures that file descriptors are always closed once the response finishes.

```javascript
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
