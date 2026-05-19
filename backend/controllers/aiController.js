exports.analyzeComplaint = async (req, res) => {
  const { description } = req.body;

  let result = {
    priority: "High",
    department: "Water Department",
    summary: description.slice(0, 60),
    response: "Your complaint has been registered successfully."
  };

  res.json(result);
};