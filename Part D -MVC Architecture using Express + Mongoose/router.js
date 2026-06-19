const express = require("express");

const {display,Insert, Update, Delete, Search } = require("./controller");

const router = express.Router();

router.get("/", display);

router.post("/Add", Insert);

router.patch("/Update/:id",Update);

router.delete("/Delete/:id", Delete);

router.get("/Search/:id",Search)


module.exports = router;