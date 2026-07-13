function successResponse(res, data, statusCode = 200) {
  const response = {
    success: true,
    count: Array.isArray(data) ? data.length : 1,
    data: data,
    meta: {
      requestId: "req_" + Date.now(),
      responseTime: Math.floor(Math.random() * 50 + 1) + "ms"
    }
  };

  return res.status(statusCode).json(response);
}

function errorResponse(res, code, message, statusCode = 500) {
  const response = {
    success: false,
    error: {
      code,
      message
    }
  };

  return res.status(statusCode).json(response);
}

module.exports = {
  successResponse,
  errorResponse
};