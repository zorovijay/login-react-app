// Used only by "npm start": forwards /api requests to the local backend
const { createProxyMiddleware } = require("http-proxy-middleware")

module.exports = function (app) {
    app.use("/api", createProxyMiddleware({ target: "http://localhost:5000" }))
}
