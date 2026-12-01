class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}

function kindA(e) {
  if (e instanceof Error) return "সাধারণ";
  if (e instanceof ValidationError) return "যাচাই";
  if (e instanceof NotFoundError) return "পাওয়া যায়নি";
  return "অচেনা";
}

function kindB(e) {
  if (e instanceof ValidationError) return "যাচাই";
  if (e instanceof NotFoundError) return "পাওয়া যায়নি";
  if (e instanceof Error) return "সাধারণ";
  return "অচেনা";
}

const list = [new ValidationError("x"), new NotFoundError("y"), new TypeError("z"), "শুধু লেখা"];
for (const e of list) {
  console.log(kindA(e), "/", kindB(e));
}
