export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  const minLength = 6;
  const maxLength = 16;
  
  // First letter must be capital
  const hasCapitalFirst = /^[A-Z]/.test(password);
  
  // Must have at least one number
  const hasNumber = /\d/.test(password);
  
  // Must have at least one special character 
  const hasSpecial = /[^A-Za-z0-9\s]/.test(password);
  
  const hasValidLength = password.length >= minLength && password.length <= maxLength;

  return hasCapitalFirst && hasNumber && hasSpecial && hasValidLength;
};

// ==========================================
// TEMPORARY TEST AREA (For Reset Password)
// ==========================================
// console.log("[TEST] Password 'Suba1234@':", validatePassword("Suba1234@"));
// console.log("[TEST] Email 'test@gmail.com':", validateEmail("test@gmail.com"));

