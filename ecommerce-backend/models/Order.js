import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user: { _id: mongoose.Schema.Types.ObjectId, name: String, email: String },
    orderItems: [
        {
            name: String,
            qty: Number,
            image: String,
            price: Number,
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }
        }
    ],
    shippingAddress: {
        address: String,
        city: String,
        postalCode: String,
        country: String
    },
    paymentMethod: String,
    totalPrice: Number,
    orderStatus: { type: String, enum: ['Pending','Shipped','Delivered','Cancelled'], default: 'Pending' },
    deliveredAt: Date
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
