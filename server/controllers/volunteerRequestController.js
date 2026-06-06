const VolunteerRequest = require("../models/VolunteerRequest");

exports.createRequest = async (req, res) => {
  try {
    const request = await VolunteerRequest.create(req.body);

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const requests = await VolunteerRequest.find();

    res.json(requests);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getRequestById = async (req, res) => {
  try {
    const request = await VolunteerRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateRequest = async (req, res) => {
  try {
    const request = await VolunteerRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(request);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteRequest = async (req, res) => {
  try {
    await VolunteerRequest.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Request deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};