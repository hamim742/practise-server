import { Router } from 'express';
import { productRoutes } from '../models/products/product.route.js';
import { userRoutes } from '../models/users/user.routes.js';
import { blogRoutes } from '../models/blog/blog.routes.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export const router = Router();

const routes = [
  {
    path: '/users',
    router: userRoutes,
  },
  {
    path: '/products',
    router: productRoutes,
  },
  {
    path: '/blogs',
    router: blogRoutes,
  }
];

routes.forEach((route) => {
  router.use(route.path, route.router);
});
