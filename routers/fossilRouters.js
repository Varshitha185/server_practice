import express from 'express';
import { OlderFossil } from '../controller/fossilController.js';

const fossilRouters = express.Router();
// Get Method

// Post Method
fossilRouters.post("/older", OlderFossil)
// Put Method

// Delete Method

export default fossilRouters;


    