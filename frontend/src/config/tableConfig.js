const tableConfig = {
  transactionTable: {
    columns: [
      {
        key: "Description",
        label: "Description",
        visibility: true,
      },
      {
        key: "Document No_",
        label: "Document Number",
        visibility: true,
      },
      {
        key: "Open Amount",
        label: "Open Amount",
        visibility: true,
      },
      {
        key: "Posting Date",
        label: "Posting Date",
        visibility: true,
      },
    ],
  },

  memberTable: {
    columns: [
      {
        key: "memberName",
        label: "Member Name",
        visibility: true,
      },
      {
        key: "memberId",
        label: "Member ID",
        visibility: true,
      },
      {
        key: "firstTelephoneLine",
        label: "Telephone",
        visibility: true,
      },
      {
        key: "accountBalance",
        label: "Account Balance",
      },
    ],
  },

  prospectApplications: {
    columns: [
      { key: "prospect_name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "first_telephone_line", label: "Phone" },
      { key: "monthly_commitment", label: "Monthly Commitment" },
      { key: "prospect_status", label: "Status" },
      { key: "created_at", label: "Applied Date" },
      { key: "actions", label: "Actions" },
    ],

    statusOptions: [
      { value: "all", label: "All Status" },
      { value: "pending", label: "Pending" },
      { value: "in-review", label: "In Review" },
      { value: "approved", label: "Approved" },
      { value: "rejected", label: "Rejected" },
      { value: "requires more info", label: "Requires More Info" },
    ],
  },

  loanApplications: {
    columns: [
      { key: "loan_application_id", label: "Application ID" },
      { key: "applicant_name", label: "Applicant" },
      { key: "amount", label: "Amount" },
      { key: "duration", label: "Duration" },
      { key: "status", label: "Status" },
      { key: "submitted_at", label: "Submitted" },
      { key: "reviewed_at", label: "Reviewed" },
      { key: "actions", label: "Actions" },
    ],

    statusOptions: [
      {
        value: "in-review",
        label: "Under Review",
        description: "Application is being reviewed by the team",
      },
      {
        value: "approved",
        label: "Approved",
        description: "Loan application is approved for processing",
      },
      {
        value: "rejected",
        label: "Rejected",
        description: "Loan application does not meet criteria",
      },
      {
        value: "requires more info",
        label: "Requires More Information",
        description: "Additional documentation or information needed",
      },
    ],
  },

  loanApplicationForm: {
    loanDuration: [
      {
        value: "",
        label: "Select duration",
      },
      {
        value: "6",
        label: "6 Months",
      },
      {
        value: "12",
        label: "12 Months",
      },
      {
        value: "18",
        label: "18 Months",
      },
      {
        value: "24",
        label: "24 Months",
      },
      {
        value: "36",
        label: "36 Months",
      },
    ],

    gracePeriod: [
      {
        value: "",
        label: "Select duration",
      },
      {
        value: "3",
        label: "3 months",
      },
      {
        value: "6",
        label: "6 months",
      },
    ],

    loanType: [
      {
        value: "",
        label: "Select type",
      },
      {
        value: "Personal",
        label: "Personal Loan",
      },
      {
        value: "Business",
        label: "Business Loan",
      },
    ],

    legalForm: [
      {
        value: "",
        label: "Select legal form",
      },
      {
        value: "Sole Proprietorship",
        label: "Sole Proprietorship",
      },
      {
        value: "Partnership",
        label: "Partnership",
      },
      {
        value: "Company",
        label: "Company (Limited Liability)",
      },
      {
        value: "Cooperative",
        label: "Cooperative",
      },
      {
        value: "Association",
        label: "Association",
      },
    ],

    businessSector: [
      {
        value: "",
        label: "Select business sector",
      },
      {
        value: "Agriculture",
        label: "Agriculture & Farming",
      },
      {
        value: "Trade",
        label: "Trade & Commerce",
      },
      {
        value: "Manufacturing",
        label: "Manufacturing",
      },
      {
        value: "Services",
        label: "Services",
      },
      {
        value: "Technology",
        label: "Technology",
      },
      {
        value: "Healthcare",
        label: "Healthcare",
      },
      {
        value: "Construction",
        label: "Construction",
      },
      {
        value: "Transportation",
        label: "Transportation",
      },
      {
        value: "Hospitality",
        label: "Hospitality & Tourism",
      },
      {
        value: "Finance",
        label: "Finance",
      },
      {
        value: "Other",
        label: "Other",
      },
    ],

    experienceYears: [
      {
        value: "",
        label: "Select experience",
      },
      {
        value: "less than 1",
        label: "Less than 1 year",
      },
      {
        value: "1-2",
        label: "1-2 years",
      },
      {
        value: "3-5",
        label: "3-5 years",
      },
      {
        value: "6-10",
        label: "6-10 years",
      },
      {
        value: "over 10",
        label: "More than 10 years",
      },
    ],
  },
};


export default tableConfig