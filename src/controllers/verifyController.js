export const verifyController = async (req, res) => {
  try {
    const user = req.user;

    user.token = null;
    user.isVerified = true;
    await user.save();

    console.log("✅ Verification successful:", user.email);

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      data: {
        fullname: user.fullname,
        email: user.email,
        age: user.age,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("❌ Verification error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
