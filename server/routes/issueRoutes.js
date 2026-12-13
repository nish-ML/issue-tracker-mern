const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.priority && req.query.priority !== 'All') {
      filter.priority = req.query.priority;
    }
    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch issues', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, description, category, priority, status } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    const newIssue = await Issue.create({ title, description, category, priority, status });
    res.status(201).json(newIssue);
  } catch (error) {
    res.status(400).json({ message: 'Invalid issue data', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedIssue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.status(200).json(updatedIssue);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update issue', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedIssue = await Issue.findByIdAndDelete(req.params.id);
    if (!deletedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.status(200).json({ message: 'Issue deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete issue', error: error.message });
  }
});

module.exports = router;
