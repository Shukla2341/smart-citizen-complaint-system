exports.getRecommendation = async (req, res) => {

  try {

    const employee = req.body;

    let recommendation = "";

    if (employee.performanceScore >= 85) {

      recommendation =
        "Promotion Recommended. Excellent performance and leadership qualities.";

    } else if (employee.performanceScore >= 60) {

      recommendation =
        "Good performance. Needs advanced skill training.";

    } else {

      recommendation =
        "Performance improvement needed. Recommend mentorship and technical training.";
    }

    res.json({
      recommendation
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
};