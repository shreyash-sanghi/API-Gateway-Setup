import { Router } from 'express';
import authRoute from "./auth.js";
import createUrl from "./createUrl.router.js";
import getUrl from "./getUrl.router.js";

const router = Router();

router.get('/', (req, res) => {
    res.send('Hello World');
});

router.use("/auth", authRoute);
router.use("/create-url", createUrl);
router.use("/get-url", getUrl);
export default router;