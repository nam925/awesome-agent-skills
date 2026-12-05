# on-finished

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Coverage Status][coveralls-image]][coveralls-url]

Run a callback when an HTTP request closes, finishes, or errors.

## About on-finished

`on-finished` is a [Node.js](https://nodejs.org/en/) module available through the [npm registry](https://www.npmjs.com/). Use it to attach a listener that runs once when a request or response finishes.

Listening to the end of a response is used to close things associated with the response, such as open files. Listening to the end of a request is used to know when to continue after reading the data.

## Installing on-finished

Install the module with the [`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```shell
npm install on-finished
```

## Using on-finished

1. Load the module in your code.

   ```js
   var onFinished = require('on-finished')
   ```

1. Close open file descriptors when the response finishes. The following example ensures that file descriptors are always closed once the response finishes.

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

### onFinished(res, listener)

Attaches a listener that waits for the response to finish. The listener is invoked only once, when the response finishes. If the response finished with an error, the first argument contains the error. If the response has already finished, the listener is invoked.

The listener is invoked as `listener(err, res)`.

```js
onFinished(res, function (err, res) {
  // clean up open fds, etc.
  // err contains the error if request error'd
})
```

### onFinished(req, listener)

Attaches a listener that waits for the request to finish. The listener is invoked only once, when the request finishes. If the request finished with an error, the first argument contains the error. If the request has already finished, the listener is invoked.

The listener is invoked as `listener(err, req)`.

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

### onFinished.isFinished(res)

Determines whether `res` has already finished. Use it to check, and to avoid starting certain operations, if the response has already finished.

### onFinished.isFinished(req)

Determines whether `req` has already finished. Use it to check, and to avoid starting certain operations, if the request has already finished.

## Special Node.js requests

### HTTP CONNECT requests

RFC 7231, section 4.3.6 defines the `CONNECT` method:

> The CONNECT method requests that the recipient establish a tunnel to
> the destination origin server identified by the request-target and,
> if successful, thereafter restrict its behavior to blind forwarding
> of packets, in both directions, until the tunnel is closed.  Tunnels
> are commonly used to create an end-to-end virtual connection, through
> one or more proxies, which can then be secured using TLS (Transport
> Layer Security, [RFC5246]).

In Node.js, these request objects come from the `'connect'` event on the HTTP server.

When you use this module on an HTTP `CONNECT` request, the module considers the request "finished" immediately, **due to limitations in the Node.js interface**. If the `CONNECT` request contains a request entity, the module considers the request "finished" even before the entity has been read.

Node.js has no response object for a `CONNECT` request, so this module does not support one.

### HTTP Upgrade requests

RFC 7230, section 6.1 defines the `Upgrade` header:

> The "Upgrade" header field is intended to provide a simple mechanism
> for transitioning from HTTP/1.1 to some other protocol on the same
> connection.

In Node.js, these request objects come from the `'upgrade'` event on the HTTP server.

When you use this module on an HTTP request with an `Upgrade` header, the module considers the request "finished" immediately, **due to limitations in the Node.js interface**. If the `Upgrade` request contains a request entity, the module considers the request "finished" even before the entity has been read.

Node.js has no response object for an `Upgrade` request, so this module does not support one.

## License

This project uses the [MIT](LICENSE) license.

[ci-image]: https://badgen.net/github/checks/jshttp/on-finished/master?label=ci
[ci-url]: https://github.com/jshttp/on-finished/actions/workflows/ci.yml
[coveralls-image]: https://badgen.net/coveralls/c/github/jshttp/on-finished/master
[coveralls-url]: https://coveralls.io/r/jshttp/on-finished?branch=master
[node-image]: https://badgen.net/npm/node/on-finished
[node-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://badgen.net/npm/dm/on-finished
[npm-url]: https://npmjs.org/package/on-finished
[npm-version-image]: https://badgen.net/npm/v/on-finished
