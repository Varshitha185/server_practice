import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema({
    name1: {
        type: String,
        required: true,         
    },
    name2: {
        type: String,
        required: true,
    },
    age1: {
        type: Number,
        required: true,
    },
    age2: {
        type: Number,
        required: true,
    },
    olderFossil: {
        type: String,
        required: true,

    }
});
const Fossil = mongoose.model('Fossil', gameSchema);
export default Fossil;