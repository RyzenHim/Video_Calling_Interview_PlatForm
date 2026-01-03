require('dotenv').config()
const app = require('express')()



app.get("/", async (req, res) => {
    res.status(200).json({ msg: "This is from the server" })
})

console.log(process.env.PORT);

app.listen(process.env.PORT, () => console.log("Server started at ", process.env.PORT))
