const sql = require('mssql')
const checkRequiredFields = require('../utils/missingFields')
const { cleanFormData } = require('../utils/formControls')
const config = require('../config/tableConfig')
const crypto = require('crypto')
const bcrypt = require('bcrypt')
const transporter = require('../utils/nodemailerTransporter')
const { generatePresignedUrl, uploadNationalId, uploadAdmissionFees } = require('../utils/s3Uploads')

// Read/GET prospects from db
exports.getProspects = async (req, res) => {
    try{
        const request = new sql.Request()
 
        const result = await request.query('SELECT * FROM Prospects ORDER BY [submitted_at] DESC')
        res.status(200).json(result.recordset)
    } catch(err) {
        res.status(500).json({error: err.message})
    }
}

// Create/POST prospect to db
exports.addProspect = async(req, res) => {
    const requiredFields = config.prospectRequiredFields

     // Validate required fields
     const missingFields = checkRequiredFields(req.body, requiredFields)
     if(missingFields.length > 0){
        return res.status(400).json({
            error: `Missing required fields: ${missingFields.join(', ')}`
        })
     }

     // Clean and validate form data
     const result = cleanFormData(req.body)
     if(!result.valid){
      return res.status(400).json({error: result.error})
     }
     const data = result.data

     // add prospect to db with stored procedure
     try{
        // generate unique prospect application ID
        const prospectId = "PA" + Date.now().toString().slice(-8)


        const request = new sql.Request()
        request.input('id', sql.VarChar(50), prospectId);
        request.input('referrer_id', sql.VarChar(50), data.referrerId);
        request.input('prospect_name', sql.VarChar(50), data.prospectName);
        request.input('date_of_birth', sql.Date, data.dateOfBirth);
        request.input('first_address_line', sql.VarChar(50), data.firstAddressLine);
        request.input('second_address_line', sql.VarChar(50), data.secondAddressLine);
        request.input('city', sql.VarChar(50), data.city);
        request.input('country', sql.VarChar(50), data.country);
        request.input('first_telephone_line', sql.VarChar(50), data.firstTelephoneLine);
        request.input('second_telephone_line', sql.VarChar(20), data.secondTelephoneLine);
        request.input('email', sql.VarChar(50), data.email);
        request.input('emergency_contact', sql.VarChar(50), data.emergencyContact);
        request.input('emergency_phonenumber', sql.VarChar(20), data.emergencyPhonenumber);
        request.input('emergency_email', sql.VarChar(50), data.emergencyEmail);
        request.input('monthly_commitment', sql.Decimal(18, 0), data.monthlyCommitment);
        request.input('sworn_statement', sql.Bit, data.swornStatement);
        request.input('prospect_status', sql.VarChar(50), data.prospectStatus);
        request.input('telegram_contact', sql.VarChar(50), data.telegramContact);
        request.input('national_id', sql.VarChar(255), data.nationalId);
        request.input('admission_fees', sql.VarChar(255), data.admissionFees);

        await request.execute('AddProspect')
        res.status(201).json({message: 'Prospect added succesfully'})

     } catch(err){
        res.status(500).json({error: err.message})
     }
    
}

// Get a single prospect
exports.getProspect = async (req, res) => {
  const { id } = req.params;

  try {
    const request = new sql.Request();
    request.input("prospect_id", sql.UniqueIdentifier, id);

    const result = await request.execute("getProspect");
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "Prospect not found" });
    }

    const prospect = result.recordset[0];

    // Generate presigned URL for national_id if it exists
    if (prospect.national_id) {
      try {
        let s3Key = prospect.national_id;
        if (s3Key.includes("amazonaws.com/")) {
          s3Key = s3Key.split("amazonaws.com/")[1];
        }
        prospect.national_id_url = await generatePresignedUrl(s3Key, 300);
      } catch (error) {
        console.error("Error generating presigned URL for national_id:", error);
        prospect.national_id_url = prospect.national_id;
      }
    }

    // Generate presigned URL for admission_fees if it exists
    if (prospect.admission_fees) {
      try {
        let s3Key = prospect.admission_fees;
        if (s3Key.includes("amazonaws.com/")) {
          s3Key = s3Key.split("amazonaws.com/")[1];
        }
        prospect.admission_fees_url = await generatePresignedUrl(s3Key, 300);
      } catch (error) {
        console.error(
          "Error generating presigned URL for admission_fees:",
          error
        );
        prospect.admission_fees_url = prospect.admission_fees;
      }
    }

    res.status(200).json(prospect);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// Update prospect and move to member
exports.updateProspectStatus = async(req, res) => {
    const { id } = req.params
    const { status, comment, modifiedBy } = req.body
    const loginUrl = process.env.CLIENT_URL + '/login'

    const generateTempPassword = () => {
      return crypto.randomBytes(8).toString("hex");
    };
    const tempPassword = generateTempPassword();

    try{
        // update status and comment in prospect table
        let request = new sql.Request()
        request.input('prospect_id', sql.UniqueIdentifier, id)
        request.input('status', sql.VarChar(50), status)
        await request.execute('UpdateProspectStatus')

        // Insert into review table
        request = new sql.Request()
        request.input('prospect_id', sql.UniqueIdentifier, id)
        request.input('comment', sql.VarChar(255), comment)
        request.input('modified_by', sql.VarChar(50), modifiedBy)
        request.input('status', sql.VarChar(50), status)
        await request.execute('InsertProspectReview')

        // Get prospect email for sending notification
        request = new sql.Request()
        request.input("prospect_id", sql.UniqueIdentifier, id);
        const result = await request.execute('getProspect')
        const prospect = result.recordset[0]

        let memberId = null

        if (status === "approved") {
          const hashedPassword = await bcrypt.hash(tempPassword, 10);

          // Add prospect to member table
          let request = new sql.Request();
          request.input("password", sql.VarChar(100), hashedPassword);
          request.input("prospect_id", sql.UniqueIdentifier, id);
          const memberResult = await request.execute("AddMember");

          // Get member ID from result
          memberId = memberResult.recordset[0].member_id
        }

        if(prospect){
            // send email
            let emailText =  `
            <p>Dear ${prospect.prospect_name},</p>
            <p>Your prospect status has been updated to <strong>${status}</strong>.</p>
            <p>Comment: ${comment}</p>
            <p>Thank you for your patience.</p>
            `

            // If prospect is approved, include member ID and temporary password
            if(status === "approved"){
                emailText += `
                <p>Congratulations! You have been approved as a member.</p>
                <p>You can log in via (do not share this link): <span>${loginUrl}</span></p>
                <p>Your Member ID is: <strong>${memberId}</strong></p>
                <p>Your temporary password is: <strong>${tempPassword}</strong></p>
                <p>Please change your password after your first login.</p>
                `
            } 


            const mailOptions = {
                from: '"CSEI" <your@email.com>',
                to: prospect.email,
                subject: 'Prospect Status Update',
                html: emailText
            }

            transporter.sendMail(mailOptions, (error, info) => {
                if(error){
                    console.log('Error sending email:', error)
                } else {
                    console.log('Email sent:', info.response)
                }
            })

        }


        res
          .status(200)
          .json({ message: "Prospect status updated" });
    } catch(err){
        res.status(500).json({error: err.message})
    }
}

// Upload national ID document endpoint
exports.uploadNationalId = (req, res) => {
    console.log("National ID upload request received");

    uploadNationalId(req, res, (err) => {
        if (err) {
            console.error("Upload error:", err);

            if (err.code === "LIMIT_FILE_SIZE") {
                return res.status(400).json({
                    error: "File too large. Maximum size is 10MB.",
                });
            }

            if (err.message && err.message.includes("Invalid file type")) {
                return res.status(400).json({
                    error: "Invalid file type. Only PDF, DOC, and DOCX files are allowed.",
                });
            }

            return res.status(400).json({
                error: err.message || "File upload failed",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                error: "No file uploaded",
            });
        }

        console.log("National ID upload successful:", req.file);

        res.status(200).json({
            message: "National ID document uploaded successfully",
            fileUrl: req.file.location,
            fileKey: req.file.key,
            originalName: req.file.originalname,
            size: req.file.size,
            mimeType: req.file.mimetype,
        });
    });
};

// Upload admission fees document endpoint
exports.uploadAdmissionFees = (req, res) => {
    console.log("Admission fees upload request received");

    uploadAdmissionFees(req, res, (err) => {
        if (err) {
            console.error("Upload error:", err);

            if (err.code === "LIMIT_FILE_SIZE") {
                return res.status(400).json({
                    error: "File too large. Maximum size is 10MB.",
                });
            }

            if (err.message && err.message.includes("Invalid file type")) {
                return res.status(400).json({
                    error: "Invalid file type. Only PDF, DOC, and DOCX files are allowed.",
                });
            }

            return res.status(400).json({
                error: err.message || "File upload failed",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                error: "No file uploaded",
            });
        }

        console.log("Admission fees upload successful:", req.file);

        res.status(200).json({
            message: "Admission fees document uploaded successfully",
            fileUrl: req.file.location,
            fileKey: req.file.key,
            originalName: req.file.originalname,
            size: req.file.size,
            mimeType: req.file.mimetype,
        });
    });
};

// download/view id card
exports.getNationalIdFile = async (req, res) => {
  const { prospectApplicationId } = req.params;

  try {
    // Get the application to find the engagement letter key
    const request = new sql.Request();
    request.input("id", sql.VarChar(50), prospectApplicationId);

    const result = await request.query(`
          SELECT national_id
          FROM Prospects
          WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "Application not found" });
    }

    const application = result.recordset[0];

    // Check if user has permission to access this file
    const isAdmin = req.user.role?.trim() === "admin";

    if (!isAdmin) {
      return res.status(403).json({ error: "Access denied" });
    }

    if (!application.national_id) {
      return res.status(404).json({ error: "No national ID found" });
    }

    // Extract S3 key
    let s3Key = application.national_id;
    if (s3Key.includes("amazonaws.com/")) {
      s3Key = s3Key.split("amazonaws.com/")[1];
    }

    // Generate presigned URL (valid for 5 minutes for security)
    const presignedUrl = await generatePresignedUrl(s3Key, 300);

    res.status(200).json({
      fileUrl: presignedUrl,
      expiresIn: 300, // 5 minutes
    });
  } catch (error) {
    console.error("Error generating file access URL:", error);
    res.status(500).json({ error: "Failed to generate file access URL" });
  }
};

// download/view admission fees document
exports.getAdmissionFeesFile = async (req, res) => {
  const { prospectApplicationId } = req.params;

  try {
    // Get the application to find the engagement letter key
    const request = new sql.Request();
    request.input("id", sql.VarChar(50), prospectApplicationId);

    const result = await request.query(`
          SELECT admission_fees,
          FROM Prospects
          WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "Application not found" });
    }

    const application = result.recordset[0];

    // Check if user has permission to access this file
    const isAdmin = req.user.role?.trim() === "admin";

    if (!isAdmin) {
      return res.status(403).json({ error: "Access denied" });
    }

    if (!application.admission_fees) {
      return res.status(404).json({ error: "No admission fees document found" });
    }

    // Extract S3 key
    let s3Key = application.admission_fees;
    if (s3Key.includes("amazonaws.com/")) {
      s3Key = s3Key.split("amazonaws.com/")[1];
    }

    // Generate presigned URL (valid for 5 minutes for security)
    const presignedUrl = await generatePresignedUrl(s3Key, 300);

    res.status(200).json({
      fileUrl: presignedUrl,
      expiresIn: 300, // 5 minutes
    });
  } catch (error) {
    console.error("Error generating file access URL:", error);
    res.status(500).json({ error: "Failed to generate file access URL" });
  }
};




