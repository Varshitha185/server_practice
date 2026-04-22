import Food from "../models/foodModel.js";

export const FavoriteFood = async (req, res) => {
    try {
        const { name, cuisine, rating } = req.body;
        const food = await Food.create({ name, cuisine, rating });
        res.status(201).json(food);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};