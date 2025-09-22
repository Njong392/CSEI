const tableConfig = {
  transactionTable: {
    columns: [
      {
        key: "Description",
        label: "tables.dashboardTransactions.columns.description",
        visibility: true,
      },
      {
        key: "Document No_",
        label: "tables.dashboardTransactions.columns.docNumber",
        visibility: true,
      },
      {
        key: "Open Amount",
        label: "tables.dashboardTransactions.columns.openAmount",
        visibility: true,
      },
      {
        key: "Posting Date",
        label: "tables.dashboardTransactions.columns.postingDate",
        visibility: true,
      },
    ],
  },

  memberTable: {
    columns: [
      {
        key: "memberName",
        label: "tables.biographyTable.columns.memberName",
        visibility: true,
      },
      {
        key: "memberId",
        label: "tables.biographyTable.columns.memberId",
        visibility: true,
      },
      {
        key: "firstTelephoneLine",
        label: "tables.biographyTable.columns.telephone",
        visibility: true,
      },
      {
        key: "accountBalance",
        label: "tables.biographyTable.columns.accountBalance",
      },
    ],
  },

  prospectApplications: {
    columns: [
      {
        key: "prospect_name",
        label: "tables.prospectTable.columns.prospectName",
      },
      { key: "email", label: "tables.prospectTable.columns.prospectEmail" },
      {
        key: "first_telephone_line",
        label: "tables.prospectTable.columns.phone",
      },
      {
        key: "monthly_commitment",
        label: "tables.prospectTable.columns.monthlyCommitment",
      },
      {
        key: "prospect_status",
        label: "tables.prospectTable.columns.prospectStatus",
      },
      {
        key: "created_at",
        label: "tables.prospectTable.columns.applicationDate",
      },
      { key: "actions", label: "tables.prospectTable.columns.actions" },
    ],

    statusOptions: [
      { value: "all", label: "tables.prospectTable.statusFilter.all" },
      { value: "pending", label: "tables.prospectTable.statusFilter.pending" },
      {
        value: "in-review",
        label: "tables.prospectTable.statusFilter.inReview",
      },
      {
        value: "approved",
        label: "tables.prospectTable.statusFilter.approved",
      },
      {
        value: "rejected",
        label: "tables.prospectTable.statusFilter.rejected",
      },
      {
        value: "requires more info",
        label: "tables.prospectTable.statusFilter.requiresInfo",
      },
    ],
  },

  loanApplications: {
    columns: [
      {
        key: "loan_application_id",
        label: "tables.loanApplicationTable.columns.applicationID",
      },
      {
        key: "applicant_name",
        label: "tables.loanApplicationTable.columns.applicant",
      },
      { key: "amount", label: "tables.loanApplicationTable.columns.amount" },
      {
        key: "duration",
        label: "tables.loanApplicationTable.columns.duration",
      },
      { key: "status", label: "tables.loanApplicationTable.columns.status" },
      {
        key: "submitted_at",
        label: "tables.loanApplicationTable.columns.submitted",
      },
      {
        key: "reviewed_at",
        label: "tables.loanApplicationTable.columns.reviewedDate",
      },
      { key: "actions", label: "tables.loanApplicationTable.columns.actions" },
    ],

    statusOptions: [
      {
        value: "all",
        label: "tables.loanApplicationTable.statusFilter.all",
        description: "All loan applications",
      },
      {
        value: "in-review",
        label: "tables.loanApplicationTable.statusFilter.inReview",
        description: "Application is being reviewed by the team",
      },
      {
        value: "approved",
        label: "tables.loanApplicationTable.statusFilter.approved",
        description: "Loan application is approved for processing",
      },
      {
        value: "rejected",
        label: "tables.loanApplicationTable.statusFilter.rejected",
        description: "Loan application does not meet criteria",
      },
      {
        value: "requires more info",
        label: "tables.loanApplicationTable.statusFilter.requiresInfo",
        description: "Additional documentation or information needed",
      },
    ],

    amountOptions: [
      { value: "all", label: "tables.loanApplicationTable.amountsFilter.all" },
      {
        value: "0-500000",
        label: "tables.loanApplicationTable.amountsFilter.under500k",
      },
      {
        value: "500000-1000000",
        label: "tables.loanApplicationTable.amountsFilter.500k-1M",
      },
      {
        value: "1000000-5000000",
        label: "tables.loanApplicationTable.amountsFilter.1M-5M",
      },
      {
        value: "5000000+",
        label: "tables.loanApplicationTable.amountsFilter.Over5M",
      },
    ],
  },

  loanApplicationForm: {
    loanDuration: [
      { value: "", label: "forms.loanForm.loanDurationOptions.select" },
      { value: "6", label: "forms.loanForm.loanDurationOptions.6" },
      { value: "12", label: "forms.loanForm.loanDurationOptions.12" },
      { value: "18", label: "forms.loanForm.loanDurationOptions.18" },
      { value: "24", label: "forms.loanForm.loanDurationOptions.24" },
      { value: "36", label: "forms.loanForm.loanDurationOptions.36" },
    ],

    gracePeriod: [
      { value: "", label: "forms.loanForm.gracePeriodOptions.select" },
      { value: "3", label: "forms.loanForm.gracePeriodOptions.3" },
      { value: "6", label: "forms.loanForm.gracePeriodOptions.6" },
    ],

    loanType: [
      { value: "", label: "forms.loanForm.loanTypeOptions.select" },
      { value: "Personal", label: "forms.loanForm.loanTypeOptions.Personal" },
      { value: "Business", label: "forms.loanForm.loanTypeOptions.Business" },
    ],

    legalForm: [
      { value: "", label: "forms.loanForm.legalFormOptions.select" },
      { value: "Sole Proprietorship", label: "forms.loanForm.legalFormOptions.Sole Proprietorship" },
      { value: "Partnership", label: "forms.loanForm.legalFormOptions.Partnership" },
      { value: "Company", label: "forms.loanForm.legalFormOptions.Company" },
      { value: "Cooperative", label: "forms.loanForm.legalFormOptions.Cooperative" },
      { value: "Association", label: "forms.loanForm.legalFormOptions.Association" },
    ],

    businessSector: [
      { value: "", label: "forms.loanForm.businessSectorOptions.select" },
      { value: "Agriculture", label: "forms.loanForm.businessSectorOptions.Agriculture" },
      { value: "Trade", label: "forms.loanForm.businessSectorOptions.Trade" },
      { value: "Manufacturing", label: "forms.loanForm.businessSectorOptions.Manufacturing" },
      { value: "Services", label: "forms.loanForm.businessSectorOptions.Services" },
      { value: "Technology", label: "forms.loanForm.businessSectorOptions.Technology" },
      { value: "Healthcare", label: "forms.loanForm.businessSectorOptions.Healthcare" },
      { value: "Construction", label: "forms.loanForm.businessSectorOptions.Construction" },
      { value: "Transportation", label: "forms.loanForm.businessSectorOptions.Transportation" },
      { value: "Hospitality", label: "forms.loanForm.businessSectorOptions.Hospitality" },
      { value: "Finance", label: "forms.loanForm.businessSectorOptions.Finance" },
      { value: "Other", label: "forms.loanForm.businessSectorOptions.Other" },
    ],

    experienceYears: [
      { value: "", label: "forms.loanForm.experienceYearsOptions.select" },
      { value: "less than 1", label: "forms.loanForm.experienceYearsOptions.less than 1" },
      { value: "1-2", label: "forms.loanForm.experienceYearsOptions.1-2" },
      { value: "3-5", label: "forms.loanForm.experienceYearsOptions.3-5" },
      { value: "6-10", label: "forms.loanForm.experienceYearsOptions.6-10" },
      { value: "over 10", label: "forms.loanForm.experienceYearsOptions.over 10" },
    ],
  },
};


export default tableConfig