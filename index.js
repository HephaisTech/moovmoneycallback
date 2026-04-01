const express = require('express')
const app = express()
const port = 3000
const defaultRouter = express.Router();
const helmet = require('helmet');

app.get('/', (req, res) => res.send('powered-by R@M1u5!'));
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
app.use((req, res, next) => {
    res.setHeader(
        'Strict-Transport-Security',
        'max-age=31536000; includeSubDomains; preload'
    );
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'none'"
    );
    res.setHeader(
        'X-Content-Type-Options',
        'nosniff'
    );
    res.setHeader(
        'X-Frame-Options',
        'DENY'
    );
    res.setHeader(
        'Referrer-Policy',
        'no-referrer'
    );
    res.setHeader(
        'Cache-Control',
        'no-store, no-cache, must-revalidate, private'
    );

    next();
});
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'none'"]
        }
    },
    frameguard: { action: 'deny' },
    referrerPolicy: { policy: 'no-referrer' }
}));

app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
});
app.disable('x-powered-by');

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