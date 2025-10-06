import express,{Request, Response, Router} from "express";
// @ts-ignore
import dbs from '../../model/Database.js'

class Routes {
    
private router: Router;

public constructor() {
    this.router = express.Router();
}

public getRouter(): Router {
    return this.router;
}

public receiveData(): void {
    this.router.post("/api/temp",  (req: Request, res: Response): void => {

        const {cod, temp, acc, bpm, lat, long, cpf} = req.body;

       if(!req.body) 
        res.status(400).json({message: "nothing received"});

    try {
        dbs.findRecord(cpf, (exists: boolean) => {                                                                                                                                                                                                                                                                                                                                                 
        
            if(exists) {
            dbs.updateCows(cod, temp, acc, bpm, lat,long,cpf);
            res.status(201).json({message: "records updated"});
            }

            else {
            dbs.insertIntoCows(cod, temp, acc,bpm,lat,long,cpf);
             res.status(201).json({message: "records inserted"});
            }
       });
    }
     catch (error) {
     console.log(error);
    }
 
    })
}
    public farmerLogin(): void {
        this.router.post('/api/login', (req: Request,res: Response) => {

            const {cpf, password} = req.body;

            if(cpf && password) {

                dbs.findFarmer(cpf,password, (exists: boolean) => {
                
                if(exists) 
                    return res.status(200).json({messsage: 'Login permitted'});

                else 
                return res.status(400).json({messsage: 'Forbidden'});

                })
            }

        })
    }

public sendData(): void {
    this.router.get("/api/data", (req: Request,res: Response): void => {
        dbs.queryAll((result: any) => {
            res.status(200).json(result.rows);
        })
    })
}
}

export default Routes;
