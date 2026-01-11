const express = require('express');
const Contact = require('../models/contact');


const router = express.Router();


router.post('/send', async (req, res) => {
    try {
        console.log(req.body);

        const contact = new Contact(req.body);
        await contact.save();

        res.json({ message: "Message sent successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;