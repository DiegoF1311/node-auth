import { Router } from "express";
import { AuthRoutes } from "./auth/routes";

export class AppRoutes {
  static get routes(): Router {
    const router = Router();

    // Define your principal routes here
    router.use('/api/auth', AuthRoutes.routes);
    // router.use('/api/users');
    // router.use('/api/products');
    // router.use('/api/clients');

    return router;
  };
};