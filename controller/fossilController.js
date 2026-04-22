import Fossil from "../models/fossilModel.js";

export const OlderFossil = async (req, res) => {
    try {
        const { name1, name2, age1, age2 } = req.body;
        const olderFossil = age1 > age2 ? name1 : name2;
        const fossil = await Fossil.create({
            name1,
            name2,
            age1,
            age2,
            olderFossil,
        });
        res.status(201).json({ olderFossil });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};