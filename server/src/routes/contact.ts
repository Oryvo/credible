import { Router } from 'express';

const router = Router();

router.post('/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'Please fill in the required fields.' });
  }

  return res.status(200).json({
    success: true,
    message: 'Thanks for reaching out. We will contact you shortly.',
    payload: { name, email, phone, subject, message }
  });
});

export default router;
