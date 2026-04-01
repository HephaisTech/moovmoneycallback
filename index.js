const express = require('express')
const app = express()
const port = 3000
const defaultRouter = express.Router();
app.get('/', (req, res) => res.send('Hello World!'));
app.use(express.json());
app.use(
    express.urlencoded({
        extended: true,
        inflate: true,
        limit: "1mb",
        parameterLimit: 5000,
        type: "application/x-www-form-urlencoded",
    })
);
defaultRouter.all('/v1/payment/moovtg/notify', async (req, res, next) => {
    console.log(req.query);
    return res.status(200).json({
        params: req.query,
        code: 0,
        message: 'success'
    })
});

app.use(defaultRouter);
app.listen(port, () => console.log(`Example app listening on port ${port}!`))