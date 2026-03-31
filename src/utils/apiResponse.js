function success(data, message) {
  return { success: true, message: message || null, data };
}

function error(message, errors) {
  return { success: false, message, errors: errors || null };
}

module.exports = { success, error };
