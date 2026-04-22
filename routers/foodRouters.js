import express from 'express';
import { FavoriteFood } from '../controller/foodController.js';

const foodRouters = express.Router();
// Get Method

// Post Method
foodRouters.post("/favorite", FavoriteFood)
// Put Method

// Delete Method    

export default foodRouters;