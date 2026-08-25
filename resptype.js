const MOOV_RESPONSE_CODES = {
  SUCCESS: {
    code: "0",
    message: "success",
  },

  INCOMPLETE_REQUEST: {
    code: "1",
    message: "Incomplete request",
  },

  INVALID_REQUEST: {
    code: "3",
    message: "Invalid request",
  },

  REFERENCE_USED: {
    code: "4",
    message: "Reference already used",
  },

  PENDING_PUSH: {
    code: "8",
    message: "Pending push payment found",
  },

  PENDING_VALIDATION: {
    code: "9",
    message: "Pending validation payment found",
  },

  NOT_ALLOWED: {
    code: "5",
    message: "Not allowed transaction",
  },

  FAILED_TRANSACTION: {
    code: "10",
    message: "Failed transaction",
  },

  FAILED: {
    code: "99",
    message: "Failed",
  },

  INVALID_AUTH: {
    code: "99",
    message: "Invalid authorization",
  },

  NOT_FOUND: {
    code: "99",
    message: "No record found",
  },

  INTERNAL_ERROR: {
    code: "100",
    message: "Failed",
  },
};

export default MOOV_RESPONSE_CODES;
