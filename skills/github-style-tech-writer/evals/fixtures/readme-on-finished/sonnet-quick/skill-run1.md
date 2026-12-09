# on-finished

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Coverage Status][coveralls-image]][coveralls-url]

Execute a callback when a HTTP request closes, finishes, or errors.

## Prerequisites

on-finished is a [Node.js](https://nodejs.org/en/) module available through the [npm registry](https://www.npmjs.com/).

## Installing on-finished

Install the module with the [`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```shell
npm install on-finished
```

## Using on-finished

Load the module in your code:

```js
var onFinished = require('on-finished')
```

### Listening for a response to finish

Use `onFinished(res, listener)` to close things associated with a response, such as open files.

The listener is invoked only once, when the response finishes. If the response finished with an error, the first argument contains the error. If the response has already finished, the listener is invoked.

1. Call `onFinished` with the response and a listener. The listener is invoked as `listener(err, res)`.

   <!-- eslint-disable handle-callback-err -->

   ```js
   onFinished(res, function (err, res) {
     // clean up open fds, etc.
     // err contains the error if request error'd
   })
   ```

### Listening for a request to finish

Use `onFinished(req, listener)` to know when to continue after reading the data.

The listener is invoked only once, when the request finishes. If the request finished with an error, the first argument contains the error. If the request has already finished, the listener is invoked.

1. Read the request data.
1. Call `onFinished` with the request and a listener. The listener is invoked as `listener(err, req)`.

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

### Checking whether a response or request has finished

Use `onFinished.isFinished(res)` to determine if `res` is already finished. Use `onFinished.isFinished(req)` to determine if `req` is already finished. Use these checks to avoid starting certain operations when the response or request has already finished.

### Closing file descriptors when a response finishes

This code ensures that file descriptors are always closed once the response finishes.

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

| Function | Description |
| --- | --- |
| `onFinished(res, listener)` | Attaches a listener that is invoked as `listener(err, res)` when the response finishes. |
| `onFinished(req, listener)` | Attaches a listener that is invoked as `listener(err, req)` when the request finishes. |
| `onFinished.isFinished(res)` | Determines if `res` is already finished. |
| `onFinished.isFinished(req)` | Determines if `req` is already finished. |

## About special Node.js requests

### HTTP CONNECT method

RFC 7231, section 4.3.6 defines the `CONNECT` method:

> The CONNECT method requests that the recipient establish a tunnel to
> the destination origin server identified by the request-target and,
> if successful, thereafter restrict its behavior to blind forwarding
> of packets, in both directions, until the tunnel is closed.  Tunnels
> are commonly used to create an end-to-end virtual connection, through
> one or more proxies, which can then be secured using TLS (Transport
> Layer Security, [RFC5246]).

In Node.js, these request objects come from the `'connect'` event on the HTTP server.

When you use this module on a HTTP `CONNECT` request, the request is considered "finished" immediately, due to **limitations in the Node.js interface**. If the `CONNECT` request contains a request entity, the request is considered "finished" even before it has been read.

There is no response object to a `CONNECT` request in Node.js, so this module does not support one.

### HTTP Upgrade request

RFC 7230, section 6.1 defines the `Upgrade` header:

> The "Upgrade" header field is intended to provide a simple mechanism
> for transitioning from HTTP/1.1 to some other protocol on the same
> connection.

In Node.js, these request objects come from the `'upgrade'` event on the HTTP server.

When you use this module on a HTTP request with an `Upgrade` header, the request is considered "finished" immediately, due to **limitations in the Node.js interface**. If the `Upgrade` request contains a request entity, the request is considered "finished" even before it has been read.

There is no response object to a `Upgrade` request in Node.js, so this module does not support one.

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
