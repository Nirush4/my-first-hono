import { serve } from '@hono/node-server';
import { Hono } from 'hono';

interface Product {
  id: string;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: '1', name: 'Laptop', price: 1200 },
  { id: '2', name: 'Headphones', price: 150 },
  { id: '3', name: 'Keyboard', price: 80 },
];

const app = new Hono();

app.get('/api/v1/', (c) => {
  return c.text('Hello Hono!');
});
app.get('/api/v1/products/search', async (c) => {
  const { sortBy, filterBy } = c.req.query();
  console.log(`sortBy: ${sortBy}, filterBy: ${filterBy}`);
  return c.text(`sort by ${sortBy} & filter by ${filterBy}`);
});

app.get('/api/v1/products/:id', async (c) => {
  const selectedProduct = products.find((p) => p.id === c.req.param('id'));

  if (!selectedProduct) {
    return c.json({ error: 'Product not found' }, 404);
  }

  return c.json(selectedProduct);
});

app.get('/api/v1/products', async (c) => {
  return c.json(products);
});

app.get('/api/v1/about', (c) => {
  return c.json({ message: 'This is a sample Hono server application.' });
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
