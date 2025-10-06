import express from "express";
import Routes from "./controller/routes/Routes.js";
import cors from "cors";
import { dirname } from "path";
import { fileURLToPath } from 'url';
// @ts-ignore 
import dbs from './model/Database.js';
class App {
    port;
    __dirname;
    app;
    routes;
    constructor(port) {
        this.port = port;
        this.__dirname = dirname(fileURLToPath(import.meta.url));
        this.routes = new Routes();
        this.app = express();
        this.middleware();
        this.listen();
        this.routes.receiveData();
        this.routes.sendData();
    }
    listen() {
        this.app.listen(this.port, "0.0.0.0", () => {
            console.log(`app is running on port ${this.port}`);
        });
    }
    middleware() {
        this.app.use(express.json());
        this.app.use(cors());
        this.app.use(this.routes.getRouter());
        //       this.app.use('/',express.static(path.join(this.__dirname, 'view/frontend/dist')));
        //this.app.get('/{*any}', (req: Request, res: Response) => {
        //  res.sendFile(path.join(this.__dirname, 'view/frontend/dist', 'index.html'));
        //})
    }
}
const app = new App(5000);
try {
    dbs.connect_database();
    console.log(`opengauss connected succesfully!`);
}
catch (e) {
    console.log(e);
}
//# sourceMappingURL=App.js.map
