require("dotenv").config()

const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()

app.use(cors())

app.get("/", (req, res) => {
    res.send("TAOBAO API RUNNING")
})

app.get("/search", async (req, res) => {

    const keyword = req.query.q

    try {

        const response = await axios.get(
            `https://api.elimapi.com/api/taobao/search?keyword=${keyword}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.ELIM_API_KEY}`
                }
            }
        )

        res.json(response.data)

    } catch (error) {

        res.status(500).json({
            error: error.message
        })
    }

})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`SERVER STARTED ${PORT}`)
})
