const Joi = require("joi");

const noteSchema = Joi.object({
    title: Joi.string().required()
        .min(1)
        .max(100),
        
    content: Joi.string().required()
        .min(5)
});   

function validateNote(req, res, next) {

    const { error } = noteSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }

    next();
}

module.exports = validateNote;
