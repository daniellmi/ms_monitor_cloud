import util from 'util'
import child from 'child_process'
const exec = util.promisify(child.exec);
//@ts-nocheck
import OpenGauss from 'node-opengauss';

const config = {
    host: '192.168.0.126',
    port: 26000,
    username: 'daniel',
    database: 'cattle',
    password: '1234@qwe'
}

class Database extends OpenGauss {
        
     constructor() {
        super();
     }

    async connect_database() {
	const {stdout} = await exec('gs_om -t status');

	if(stdout.includes('Unavailable')) {
	console.log("restarting opengauss");
	await exec('gs_om -t start');
}
        await this.connect(config);
    }

 findRecord(client_cpf, callback) {

        this.query(`SELECT cpf FROM cows`,  result => {

        const exists = result.rows.some(item => item.cpf == client_cpf);
        callback(exists);
    });
    }

    insertIntoCows(cod, temp, acc, heartbeat, latitude, longitude, cpf) {
        this.query(`INSERT INTO cows VALUES (${cod}, ${temp}, ${acc}, ${heartbeat}, 
            ${latitude}, ${longitude}, ${cpf})`, result =>  {
            console.log(result);
        });
    }

    updateCows(client_cod, temp, acc, heartbeat, latitude, longitude, cpf) {
        this.query(`UPDATE cows SET temperature = ${temp}, accelerometer = ${acc},
            heartbeat = ${heartbeat}, latitude = ${latitude}, longitude = ${longitude}
            WHERE cod_cow = ${client_cod} AND cpf = ${cpf}`, result => {
                console.log(result);
            });
    }

    queryAll(callback) {
        this.query(`SELECT * FROM cows ORDER BY cod_cow`, result => {
            callback(result);
        })
    }

    findFarmer(client_cpf,client_password, callback) {
        this.query(`SELECT cpf, password FROM farmer`, result => {
            const exists = result.some(item => item.cpf == client_cpf && item.password == client_password);
            callback(exists);
        })
    }

}

const dbs = new Database();
export default dbs;
