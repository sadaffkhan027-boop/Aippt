const { Schema, model } = require('../connection');

const slideSchema = new Schema({
    title: { type: String },
    subtitle: { type: String },
    bullets: [{ type: String }],
    image: { type: String },
    imageThumb: { type: String },
    imageAuthor: { type: String },
    imageAuthorLink: { type: String },
});

const presentationSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'users', required: true },
    topic: { type: String, required: true },
    tone: { type: String, default: 'Professional' },
    slideCount: { type: Number },
    slides: [slideSchema],
}, { timestamps: true });

module.exports = model('presentations', presentationSchema);
