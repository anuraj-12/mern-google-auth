export const validate = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body);
    req.body = parseBody;
    next();
  } catch (err) {
    const status = err.status;
    const message = err.issues[0].message;
    const extraMessage = err.extraMessage;

    const error = {
      status,
      message,
      extraMessage,
    };
    next(error);
  }
};
