const pageConfig = {
  sidebarLinks: [
    {
      icon: "fa-solid fa-house",
      label: "sidebar.dashboardLabel",
      route: "/dashboard",
    },
    {
      icon: "fa-solid fa-user",
      label: "sidebar.biographyLabel",
      route: "/biography",
    },
    {
      icon: "fa-solid fa-bell",
      label: "sidebar.announcementsLabel",
      route: "/announcements",
    },
    {
      icon: "fa-solid fa-folder",
      label: "sidebar.prospectLabel",
      route: "/admin/prospect-applications",
      roles: ["admin"],
    },
    {
      icon: "fa-solid fa-money-bill-wave",
      label: "sidebar.loanLabel",
      route: "/loans",
    },
    {
      icon: "fa-solid fa-money-bill-wave",
      label: "sidebar.loanApplicationLabel",
      route: "/admin/loans",
      roles: ["admin"],
    },
  ],

  sidebarFooterLinks: [
    {
      icon: "fa-solid fa-right-from-bracket",
      label: "sidebar.logoutLabel",
      action: "logout",
    },
  ],

  rightMenuAccountDetails: [
    {
      icon: "fa-solid fa-link",
      label: "sidebar.copyLink",
      class: "text-blue underline",
      data: "http://localhost:3001/prospect?referralId=${memberId}",
    },
    {
      icon: "fa-solid fa-envelope",
      label: "sidebar.email",
      dataKey: "email",
      fallback: "Not provided",
    },
    {
      icon: "fa-solid fa-phone",
      label: "sidebar.phoneNumber",
      dataKey: "first_telephone_line",
      fallback: "Not provided",
    },
    {
      icon: "fa-solid fa-circle-check",
      label: "sidebar.accountStatus",
      data: "Active",
      iconStyle: "text-green-800",
    },
  ],

  rightMenuAccountActions: [
    {
      icon: "fa-solid fa-download",
      label: "sidebar.downloadLetter",
    },
  ],

  biographyTableViews: [
    {
      icon: "fa-solid fa-list",
      name: "Table",
    },
    {
      icon: "fa-solid fa-grip",
      name: "Tiles",
    },
    {
      icon: "fa-solid fa-grip-vertical",
      name: "Long tiles",
    },
  ],

  loginRequiredFields: ["memberId", "password"],

  prospectFormFields: [
    {
      label: "forms.prospectForm.fields.prospectName",
      model: "",
      type: "text",
      placeholder: "forms.prospectForm.fields.prospectName",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.dateOfBirth",
      model: "dateOfBirth",
      type: "date",
      placeholder: "forms.prospectForm.fields.dateOfBirth",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.firstAddressLine",
      model: "firstAddressLine",
      type: "text",
      placeholder: "forms.prospectForm.fields.firstAddressLine",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.secondAddressLine",
      model: "secondAddressLine",
      type: "text",
      placeholder: "forms.prospectForm.fields.secondAddressLine",
      class: "col-span-6 md:col-span-3",
      optional: true,
    },
    {
      label: "forms.prospectForm.fields.country",
      model: "country",
      type: "text",
      placeholder: "forms.prospectForm.fields.country",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.city",
      model: "city",
      type: "text",
      placeholder: "forms.prospectForm.fields.city",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },

    {
      label: "forms.prospectForm.fields.firstTelephoneLine",
      model: "firstTelephoneLine",
      type: "tel",
      placeholder: "forms.prospectForm.fields.firstTelephoneLine",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.secondTelephoneLine",
      model: "secondTelephoneLine",
      type: "text",
      placeholder: "forms.prospectForm.fields.secondTelephoneLine",
      class: "col-span-6 md:col-span-3",
      optional: true,
    },

    {
      label: "forms.prospectForm.fields.email",
      model: "email",
      type: "email",
      placeholder: "forms.prospectForm.fields.email",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.telegramContact",
      model: "telegramContact",
      type: "text",
      placeholder: "forms.prospectForm.fields.telegramContact",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },

    {
      label: "forms.prospectForm.fields.emergencyPhonenumber",
      model: "emergencyPhonenumber",
      type: "tel",
      placeholder: "forms.prospectForm.fields.emergencyPhonenumber",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.emergencyEmail",
      model: "emergencyEmail",
      type: "email",
      placeholder: "forms.prospectForm.fields.emergencyEmail",
      class: "col-span-6 md:col-span-3",
      optional: false,
    },
    {
      label: "forms.prospectForm.fields.emergencyContact",
      model: "emergencyContact",
      type: "text",
      placeholder: "forms.prospectForm.fields.emergencyContact",
      class: "col-span-6",
      optional: false,
    },

    {
      label: "forms.prospectForm.fields.monthlyCommitment",
      model: "monthlyCommitment",
      type: "select",
      class: "col-span-6",
      optional: false,
      options: [
        { label: "25,000", value: 25000 },
        { label: "50,000", value: 50000 },
        { label: "75,000", value: 75000 },
        { label: "100,000", value: 100000 },
      ],
    },
  ],
};

export default pageConfig