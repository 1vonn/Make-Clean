import express from 'express';

import { createUser} from "../controllers/user.controller.js";
import { loginUser } from "../controllers/user.controller.js";
import { getUser } from '../controllers/user.controller.js';
import { getUserById } from '../controllers/user.controller.js';
import { updateUser } from '../controllers/user.controller.js';
import { deleteUser } from '../controllers/user.controller.js';
const router = express.Router();

// Route to register a new user
router.post('/register', createUser);

// Route to login an existing user
router.post('/login', loginUser);
router.get("/", getUser);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/:id',deleteUser)

export default router;
