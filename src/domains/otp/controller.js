const sendEmail = require("./../../util/sendEmail");

// const verifyOTP = async ({ email, otp }) => {
//   try {
//     if (!(email && otp)) {
//       throw Error("Provide values for email, otp");
//     }

//     // ensure otp record exists
//     const matchedOTPRecord = await OTP.findOne({ email });

//     if (!matchedOTPRecord) {
//       throw Error("No otp records found.");
//     }

//     const { expiresAt } = matchedOTPRecord;
//     if (expiresAt < Date.now()) {
//       throw Error("Code has expired. Request for a new one.");
//     }

//     // not expired yet, verify value
//     const hashedOTP = matchedOTPRecord.otp;
//     const validOTP = await verifyHashedData(otp, hashedOTP);

//     return validOTP;
//   } catch (error) {
//     throw error;
//   }
// };

const sendOTP = async ({ email, subject, message, otp }) => {
  try {
    if (!(email && subject && message && otp)) {
      throw Error("Provide values for email, subject, message");
    }

    // send email
    const mailOptions = {
      from: "Global Mining Firm <noreply@globalminingfirm.org>",
      to: email,
      subject,
      html: `
        <p>Your one-time password is: 
        <span style='font-size:18px; font-weight:bold; color:#d9534f;'>${otp}</span></p>
        <p>Expires in 10 minutes. Do not share it with anyone.</p>
        <hr>
       
        <p>Best Regards,<br>Global Mining Firm Support Team</p>
`,
    };
    await sendEmail(mailOptions);

    const createdOTPRecord = {
      statusCode: 200,
      status: "OTP Sent to ",
      email: email,
      otp: otp,
      createdAt: new Date(),
    };
    return createdOTPRecord;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  sendOTP,
  // , verifyOTP
};
