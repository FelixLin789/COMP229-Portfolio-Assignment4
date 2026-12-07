const getErrorMessage = (err) => {
  let message = "Something went wrong";
  if (err.code) {
    switch (err.code) {
      case 11000:
      case 11001:
        message = getUniqueErrorMessage(err);
        break;
      default:
        message = "Something went wrong";
    }
  } else {
    for (let errName in err.errors) {
      if (err.errors[errName].message) message = err.errors[errName].message;
    }
  }
  return message;
};
const getUniqueErrorMessage = (err) => {
  return err.keyPattern?.email ? "Email already exists" : "A record with that value already exists";
};
export default { getErrorMessage };
