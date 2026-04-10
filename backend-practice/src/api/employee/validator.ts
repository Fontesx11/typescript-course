import { Response, Request, NextFunction } from 'express';
import {z, ZodError} from 'zod'

const EmployeeSchema = z.object({
    name: z.string(),
    salary: z.number(),
    position: z.enum(['Manager', 'HR', 'Engineer']),
    employedAt: z.date().optional(),
    id: z.string().optional()
}).strict()

type ZodEmployee = z.infer<typeof EmployeeSchema>

export function validateAsEmployee(req: Request, res: Response, next: NextFunction) {
    try {
        const parsedResult = EmployeeSchema.parse(req.body)
        next()
    } catch (error) {
       if(error instanceof ZodError){
        res.status(400);
       }
        next(error)
    }
}

