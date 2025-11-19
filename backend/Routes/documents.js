import express from "express";

const router = express.Router();

const getDocumets = async (req, res) => {
  const email = req.user;
  let data = {
    "abc@gmail.com": ["Pizza", "Burger", "Submarine"],
    "bcd@gmail.com": ["Chocolate", "Ice-cream", "Waffle"],
    "cde@gmail.com": ["Briyani", "Fried-rice", "Sawan"],
  };
  try {
    res.status(200).send(data[email]);
  } catch (err) {
    res.status(500).send(err.data);
  }
};

router.get("/", getDocumets);

export default router;
