import express from "express";
// @ts-ignore
import dbs from '../../model/Database.js';
class Routes {
    router;
    constructor() {
        this.router = express.Router();
    }
    getRouter() {
        return this.router;
    }
    receiveData() {
        this.router.post("/api/temp", (req, res) => {
            const { cod, temp, acc } = req.body;
            if (!req.body)
                res.status(400).json({ message: "nothing received" });
            try {
                dbs.findRecord(cod, (exists) => {
                    if (exists) {
                        dbs.updateCows(cod, temp, acc);
                        res.status(201).json({ message: "records updated" });
                    }
                    else {
                        dbs.insertIntoCows(cod, temp, acc);
                        res.status(201).json({ message: "records inserted" });
                    }
                });
            }
            catch (error) {
                console.log(error);
            }
        });
    }
    sendData() {
        this.router.get("/api/data", (req, res) => {
            dbs.queryAll((result) => {
                res.status(200).json(result.rows);
            });
        });
    }
}
export default Routes;
//# sourceMappingURL=Routes.js.map