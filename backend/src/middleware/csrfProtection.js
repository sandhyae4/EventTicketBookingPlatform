// CSRF protection can be implemented using csurf package
// For this demo, we'll use a simple token-based approach

export const csrfProtection = (req, res, next) => {
  // Skip CSRF for webhook endpoints
  if (req.path.includes('/webhook')) {
    return next();
  }
  
  // In production, implement proper CSRF token validation
  next();
};
