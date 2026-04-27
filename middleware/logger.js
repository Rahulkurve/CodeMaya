module.exports = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    console.log({
      user: req.user?.id,
      path: req.path,
      time: Date.now() - start
    });
  });

  next();
};