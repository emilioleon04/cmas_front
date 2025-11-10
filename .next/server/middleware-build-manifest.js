self.__BUILD_MANIFEST = {
  "polyfillFiles": [
    "static/chunks/polyfills.js"
  ],
  "devFiles": [
    "static/chunks/react-refresh.js"
  ],
  "ampDevFiles": [],
  "lowPriorityFiles": [],
  "rootMainFiles": [],
  "pages": {
    "/_app": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/_app.js"
    ],
    "/_error": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/_error.js"
    ],
    "/login": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/login.js"
    ],
    "/payment/cvv": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/payment/cvv.js"
    ],
    "/payment/processing": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/payment/processing.js"
    ],
    "/payment/select-card": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/payment/select-card.js"
    ],
    "/payment/success": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/payment/success.js"
    ],
    "/saldo": [
      "static/chunks/webpack.js",
      "static/chunks/main.js",
      "static/chunks/pages/saldo.js"
    ]
  },
  "ampFirstPages": []
};
self.__BUILD_MANIFEST.lowPriorityFiles = [
"/static/" + process.env.__NEXT_BUILD_ID + "/_buildManifest.js",
,"/static/" + process.env.__NEXT_BUILD_ID + "/_ssgManifest.js",

];