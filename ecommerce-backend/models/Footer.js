import mongoose from 'mongoose';

const footerSchema = new mongoose.Schema({
    contactInfo: { phoneNumber: String, email: String, address: String },
    socialLinks: [{ platform: String, url: String }],
    paymentMethods: [{ name: String, iconUrl: String }],
    footerLinkColumns: [
        { title: String, links: [{ text: String, url: String }] }
    ]
}, { timestamps: true });

export default mongoose.model('Footer', footerSchema);
