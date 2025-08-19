function formatString(str) {
    if(!str) return ""
    return str.trim().charAt(0).toUpperCase() + str.trim().slice(1).toLowerCase()
}

// regex to validate email
function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// regex to validate phone numbers
function validatePhone(phone) {
  return /^\+?\d{8,15}$/.test(phone.replace(/[\s\-()]/g, ""));
}

function cleanFormData(data){
    data.country = formatString(data.country)
    data.city = formatString(data.city)
    data.firstAddressLine = formatString(data.firstAddressLine);
    data.secondAddressLine = formatString(data.secondAddressLine);

    if (!validateEmail(data.email))
      return { valid: false, error: "Invalid email format" };
    if (!validateEmail(data.emergencyEmail))
      return { valid: false, error: "Invalid email format" };
    if (!validatePhone(data.firstTelephoneLine))
      return { valid: false, error: "Phone numbers must have 8-15 digits" };
   

    return { valid: true, data };
}

module.exports = { cleanFormData}