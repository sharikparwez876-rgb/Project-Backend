
import aiService from "../services/aiService.js";
import Brief from "../models/Brief.js";

// Generate AI Brief
export const generateBrief = async (req, res) => {
  try {
    const { projectRequest } = req.body;

    if (
      typeof projectRequest !== "string" ||
      !projectRequest.trim()
    ) {
      return res.status(400).json({
        message: "Please enter a valid project request."
      });
    }

    if (projectRequest.length > 10000) {
      return res.status(400).json({
        message: "Project request is too long."
      });
    }

    const result = await aiService(projectRequest.trim());

    return res.status(200).json({
      success: true,
      message: "Brief generated successfully",
      brief: result
    });

  } catch (error) {
    console.error("Generate Brief Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to generate brief. Please try again."
    });
  }
};


// Save Brief
export const saveBrief = async (req, res) => {
  try {
    const brief = await Brief.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Brief saved successfully",
      brief
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// Get All Briefs
export const getBriefs = async (req, res) => {
  try {
    const briefs = await Brief.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      briefs
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch briefs"
    });
  }
};


// Get Single Brief
export const getBriefById = async (req, res) => {
  try {
    const brief = await Brief.findById(req.params.id);

    if (!brief) {
      return res.status(404).json({
        message: "Brief not found"
      });
    }

    return res.status(200).json({
      success: true,
      brief
    });

  } catch (error) {
    return res.status(400).json({
      message: "Invalid brief ID"
    });
  }
};


// Update Edited Brief
export const updateBrief = async (req, res) => {
  try {
    const brief = await Brief.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!brief) {
      return res.status(404).json({
        message: "Brief not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Brief updated successfully",
      brief
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};
