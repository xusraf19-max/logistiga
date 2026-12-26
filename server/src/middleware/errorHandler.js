export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Yo‘nalish topilmadi: ${req.method} ${req.originalUrl}`
  });
}

export function errorHandler(err, req, res, _next) {
  console.error('[API Error]', err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages[0] || 'Ma‘lumotlar validatsiyadan o‘tmadi',
      errors: messages
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Noto‘g‘ri ID formati'
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'maydon';
    return res.status(409).json({
      success: false,
      message: `Bu ${field} qiymati tizimda allaqachon mavjud`
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Ichki server xatoligi'
  });
}
