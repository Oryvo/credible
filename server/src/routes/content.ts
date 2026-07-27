import { Router } from 'express';
import { posts, testimonials } from '../data/mockData.js';

const router = Router();

router.get('/posts', (_req, res) => {
  res.json(posts);
});

router.get('/testimonials', (_req, res) => {
  res.json(testimonials);
});

export default router;
