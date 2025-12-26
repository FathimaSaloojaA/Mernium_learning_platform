import Application from "../models/Application.js";
import fetch from "node-fetch";

export const createApplication = async (req, res) => {
  try {
    // 1️⃣ Save to MongoDB
    const application = await Application.create(req.body);

    // 2️⃣ Send to Google Sheet
    await fetch(
      "https://script.google.com/macros/s/AKfycbxOeFiP9udHCROkPXEPHKgFrRwLeTjANT1-G75jmv1T-G_ryaHtqfuvzlYajfWVAHrh-w/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: req.body.name,
          email: req.body.email,
          countryCode: req.body.phoneCode,
          number: req.body.phoneNumber,
          background: req.body.background,
          commitment: req.body.commitment,
        }),
      }
    );

    // 3️⃣ Respond to frontend
    res.status(201).json({
      success: true,
      application,
    });

  } catch (error) {
    console.error("Application submission error:", error);

    res.status(500).json({
      success: false,
      message: "Application submission failed",
    });
  }
};
