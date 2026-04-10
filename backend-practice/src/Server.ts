import  express, {Response, Request, NextFunction} from 'express'
import employeeRouter from './api/employee/employee.router'
import reportsRouter from './api/reports/Reports.route'

const port = 3000

export class Server {
    private app = express()

    startServer(){


         this.app.use(function (req: Request, res: Response, next: NextFunction) {
            res.header("Access-Control-Allow-Origin", "http://localhost:5173"); 
            res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
            next();
        });
        
    
        this.app.use(express.json())
        this.app.use('/employee', employeeRouter )
         this.app.use('/reports', reportsRouter )

         this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
            console.error(err.stack)
            res.send(err.message)
            next();
        })

        this.app.listen(port, ()=>{
            console.log(`Server running on port ${port}`)
        })
    }
}

new Server().startServer()