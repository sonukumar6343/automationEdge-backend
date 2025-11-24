import { body, validationResult } from 'express-validator';

export const validateGeneration = [
  body('prompt')
    .trim()
    .notEmpty()
    .withMessage('Prompt is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Prompt must be between 10 and 1000 characters'),
  body('language')
    .trim()
    .notEmpty()
    .withMessage('Language is required')
    .isIn(['python', 'javascript', 'cpp', 'java', 'go'])
    .withMessage('Invalid language'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];