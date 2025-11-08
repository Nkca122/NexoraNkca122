class ExpressError extends Error {
  constructor(status = 500, message = "Internal Server Error") {
    super(message);
    this.status = status;
    this.name = "ExpressError"
  }
}

module.exports = ExpressError;
