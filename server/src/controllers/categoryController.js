import * as Category from '../models/categoryModel.js';

const notFound = (res) => res.status(404).json({ error: 'Category not found' });

export async function list(req, res) {
  res.json(await Category.findAll());
}

export async function getOne(req, res) {
  const category = await Category.findById(req.params.id);
  if (!category) return notFound(res);
  res.json(category);
}

export async function create(req, res) {
  const category = await Category.create(req.body.name);
  res.status(201).location(`/api/categories/${category.id}`).json(category);
}

export async function update(req, res) {
  const category = await Category.update(req.params.id, req.body.name);
  if (!category) return notFound(res);
  res.json(category);
}

export async function remove(req, res) {
  const deleted = await Category.remove(req.params.id);
  if (!deleted) return notFound(res);
  res.status(204).end();
}

export async function listExpenses(req, res) {
  const category = await Category.findById(req.params.id);
  if (!category) return notFound(res);
  res.json(await Category.findExpenses(req.params.id));
}
