import { Router, Response, Request } from "express";

import * as handlers from './employee.handler'
import { validateAsEmployee } from "./validator";

const employeeRouter = Router();

employeeRouter.get('/', handlers.getAll)

employeeRouter.get('/:id', handlers.getById)

employeeRouter.post('/', validateAsEmployee, handlers.addEmployee)

employeeRouter.put('/', ((req: Request, res: Response) => {
    res.send("Hello World! emp");
}));

export default employeeRouter;
