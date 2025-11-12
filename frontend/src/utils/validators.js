export const checkRequiredFields = (data, requiredFields = []) => {
  for (const field of requiredFields) {
    const value = data[field];
    if (value === undefined || value === null || value === "") {
      return `${field} is required`;
    }
  }
  return null;
};

export const checkRegexFields = (data, regexRules) => {
  for (const field in regexRules) {
    let value;
    
    // Handle nested fields like customer.name, customer.email
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      value = data[parent]?.[child];
    } else {
      value = data[field];
    }

    if (value !== undefined && value !== null && value !== '') {
      if (!regexRules[field].test(value)) {
        return `${field} is invalid`;
      }
    }
  }
  return null;
};

// Regex patterns for validation
export const regexRules = {
  login: {
    email: /^\S+@\S+\.\S+$/,
    password: /^.{6,}$/,
  },
  user: {
    username: /^[a-zA-Z ]{2,50}$/,
    email: /^\S+@\S+\.\S+$/,
    password: /^.{6,}$/,
  }
};




