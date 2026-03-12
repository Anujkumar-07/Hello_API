exports.sayHello = (req, res) => {
  res.json({
    message: "Hello Developer",
    project: "Day 1 API",
  });
};

exports.healthCheck = (req, res) => {
  res.json({
    status: "Server is running",
    uptime: process.uptime(),
  });
};
