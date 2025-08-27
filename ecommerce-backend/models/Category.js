import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, unique: true },
    image: String,
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    tagline: String
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);
