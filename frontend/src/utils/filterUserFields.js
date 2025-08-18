const filterUserFields = (user) => {
    const {
      city,
      country,
      email,
      emergency_contact,
      emergency_email,
      first_telephone_line,
      second_telephone_line,
      first_address_line,
      second_address_line,
      member_id,
      member_name,
      profile_id_url,
      role,
      balance,
      emergency_phonenumber,
      telegram_contact
    } = user || {};

    return {
      city,
      country,
      email,
      emergency_contact,
      emergency_email,
      first_telephone_line,
      second_telephone_line,
      first_address_line,
      second_address_line,
      member_id,
      member_name,
      role,
      profile_id_url,
      balance,
      emergency_phonenumber,
      telegram_contact
    };
}

export default filterUserFields;