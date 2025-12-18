import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { db } from '../lib/db';
import { todos } from '../lib/db/schema';
import { eq } from 'drizzle-orm';

const app = new Hono();

app.use('*', cors({
  origin: 'http://localhost:3000',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type'],
}));

// Get all todos
app.get('/api/todos', async (c) => {
  try {
    const allTodos = await db.select().from(todos).orderBy(todos.createdAt);
    return c.json(allTodos);
  } catch (error) {
    return c.json({ error: 'Failed to fetch todos' }, 500);
  }
});

// Create a new todo
app.post('/api/todos', async (c) => {
  try {
    const { title, description } = await c.req.json();
    const newTodo = await db.insert(todos).values({
      title,
      description,
    }).returning();
    return c.json(newTodo[0], 201);
  } catch (error) {
    return c.json({ error: 'Failed to create todo' }, 500);
  }
});

// Update a todo
app.put('/api/todos/:id', async (c) => {
  try {
    const id = parseInt(c.req.param('id'));
    const { title, description, completed } = await c.req.json();
    
    const updatedTodo = await db.update(todos)
      .set({ 
        title, 
        description, 
        completed,
        updatedAt: new Date()
      })
      .where(eq(todos.id, id))
      .returning();
    
    if (updatedTodo.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json(updatedTodo[0]);
  } catch (error) {
    return c.json({ error: 'Failed to update todo' }, 500);
  }
});

// Delete a todo
app.delete('/api/todos/:id', async (c) => {
  try {
    const id = parseInt(c.req.param('id'));
    const deletedTodo = await db.delete(todos).where(eq(todos.id, id)).returning();
    
    if (deletedTodo.length === 0) {
      return c.json({ error: 'Todo not found' }, 404);
    }
    
    return c.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    return c.json({ error: 'Failed to delete todo' }, 500);
  }
});

const port = 3001;
console.log(`🦄 Kiro Ghost API Server is running on port ${port}`);

serve({
  fetch: app.fetch,
  port,
});