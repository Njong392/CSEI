const sql = require('mssql')
const transporter = require('../utils/nodemailerTransporter')
const checkRequiredFields = require('../utils/missingFields')

// Get announcements
exports.getAnnouncements = async(req, res) => {
    try{
        const request = new sql.Request()

        const result = await request.query(`
            SELECT
                a.announcement_id,
                a.announcement_content,
                a.posted_at,
                a.posted_by_id,
                m.member_name AS posted_by_name
            FROM Announcements a
            LEFT JOIN Members m ON a.posted_by_id = m.member_id
            ORDER BY a.posted_at DESC
                
        `)

        res.status(200).json(result.recordset)
    } catch (err){
        res.status(500).json({ error: err.message })
    }
}

// Get a single announcement
exports.getAnnouncement = async(req, res) => {
    const { announcementId } = req.params

    try{
        const request = new sql.Request()
        request.input('announcementId', sql.VarChar(50), announcementId)

        const result = await request.query(`
            SELECT
                a.announcement_id,
                a.announcement_content,
                a.posted_at,
                a.posted_by_id,
                m.member_name AS posted_by_name
            FROM Announcements a
            LEFT JOIN Members m ON a.posted_by_id = m.member_id
            WHERE a.announcement_id = @announcementId
        `)
        
        if(result.recordset.length === 0){
            res.status(404).json({ error: 'Announcement not found'})
        }

        res.status(200).json(result.recordset[0])

    } catch{
        res.status(500).json({ error: err.message })
    }
}

// Post announcements
exports.createAnnouncement = async (req, res) => {
  const { announcementContent } = req.body;
  const { memberId } = req.user; // Admin ID from JWT

  const requiredFields = ["announcementContent"];

  // Validate required fields
  const missingFields = checkRequiredFields(req.body, requiredFields);
  if (missingFields.length > 0) {
    return res.status(400).json({
      error: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  // Validate content length
  if (announcementContent.trim().length < 10) {
    return res.status(400).json({
      error: "Announcement content must be at least 10 characters long",
    });
  }

  try {
    // Generate unique announcement ID
    const announcementId = "ANN" + Date.now().toString();

    // Insert announcement
    const request = new sql.Request();
    request.input("announcement_id", sql.VarChar(50), announcementId);
    request.input("announcement_content", sql.Text, announcementContent.trim());
    request.input("posted_by_id", sql.VarChar(10), memberId);
    request.input("posted_at", sql.DateTime, new Date());

    await request.query(`
            INSERT INTO Announcements (
                announcement_id,
                announcement_content,
                posted_by_id,
                posted_at
            ) VALUES (
                @announcement_id,
                @announcement_content,
                @posted_by_id,
                @posted_at
            )
        `);

    // Get admin details for email
    const adminRequest = new sql.Request();
    adminRequest.input("member_id", sql.VarChar(10), memberId);
    const adminResult = await adminRequest.query(
      "SELECT member_name FROM Members WHERE member_id = @member_id"
    );
    const adminName = adminResult.recordset[0]?.member_name || "CSEI Admin";

    // Send notification emails to all members
    await sendAnnouncementNotification(
      announcementContent,
      adminName,
      announcementId
    );

    res.status(201).json({
      message: "Announcement posted successfully",
      announcement: {
        announcement_id: announcementId,
        announcement_content: announcementContent,
        posted_by_id: memberId,
        posted_by_name: adminName,
        posted_at: new Date(),
      },
    });
  } catch (err) {
    console.error("Error creating announcement:", err);
    res.status(500).json({ error: err.message });
  }
};


// Delete announcements
exports.deleteAnnouncement = async (req, res) => {
  const { announcementId } = req.params;

  try {
    // Check if announcement exists
    let request = new sql.Request();
    request.input("announcement_id", sql.VarChar(50), announcementId);

    const checkResult = await request.query(`
            SELECT announcement_id FROM Announcements 
            WHERE announcement_id = @announcement_id
        `);

    if (checkResult.recordset.length === 0) {
      return res.status(404).json({ error: "Announcement not found" });
    }

    // Delete announcement
    request = new sql.Request();
    request.input("announcement_id", sql.VarChar(50), announcementId);

    await request.query(`
            DELETE FROM Announcements 
            WHERE announcement_id = @announcement_id
        `);

    res.status(200).json({
      message: "Announcement deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting announcement:", err);
    res.status(500).json({ error: err.message });
  }
};

// Send announcement email
const sendAnnouncementNotification = async (announcementContent, postedBy, announcementId) => {
  try {
        console.log('Sending announcement notifications to all members...')

        // Get members with valid email addresses
        const request = new sql.Request()
        const result = await request.query(`
            SELECT member_id, member_name, email
            FROM Members
            WHERE email = 'fanofmamaafrica@gmail.com'
        `)

        const members = result.recordset
        console.log(`Found ${members.length} members with valid email addresses.`)

        if(members.length === 0){
            console.log('No members with valid emails found')
            return
        }

        // Truncate content for email preview
        const contentPreview = announcementContent.length > 200 ? announcementContent.substring(0, 200) + '...' : announcementContent

        // Send email 
        const emailSubject = 'New Announcement - CSEI'
        const emailHtml = `
            <h2>New Announcement</h2>
            <p>Dear Member,</p>
            <p>A new announcement has been posted by ${postedBy}.</p>
            
            <div style="background-color: #F3F4F6; padding: 20px; border-left: 4px solid #3B82F6; margin: 20px 0;">
                <p style="margin: 0; white-space: pre-wrap;">${contentPreview}</p>
            </div>
            
            ${announcementContent.length > 200 ? '<p><em>This is a preview. Log in to see the full announcement.</em></p>' : ''}
            
            <p>Log in to your account to view all announcements and stay updated.</p>
            
            <p>Posted on: ${new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })}</p>
            
            <p>Best regards,<br>CSEI Team</p>
        `

        // Send emails to all members
        let successCount = 0
        let failCount = 0
        
        for (const member of members) {
            try {
                const mailOptions = {
                    from: '"CSEI Announcements" <announcements@csei.com>',
                    to: member.email,
                    subject: emailSubject,
                    html: emailHtml
                }
                
                await transporter.sendMail(mailOptions)
                successCount++
                console.log(`Notification sent to ${member.member_name} (${member.email})`)
            } catch (error) {
                failCount++
                console.error(`Failed to send to ${member.member_name}:`, error.message)
            }
        }
        
        console.log(`Notification summary: ${successCount} sent, ${failCount} failed`)


    }
    catch(err){
        console.error('Error sending announcement notifications:', err)
    }
}