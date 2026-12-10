import { PaginationRequest } from "../../../../../common/application/dtos/requests/pagination.request";
import { HttpErrorHandler } from "../../../../../common/infrastructure/adapters/input/handlers/http-error.handler";
import { CreateEmployeesRequest } from "../../../../application/dtos/requests/create-employees.request";
import { UpdateEmployeesRequest } from '../../../../application/dtos/requests/update-employees.request';
import { CreateEmployeeUseCase } from "../../../../application/uses-case/create-employees.use-case";
import { DeleteEmployeeUseCase } from "../../../../application/uses-case/delete-employees.use-case";
import { FindAllEmployeesUseCase } from "../../../../application/uses-case/find-all-employees.use-case";
import { FindOneEmployeeByIdUseCase } from '../../../../application/uses-case/find-one-employees-by-id.use-case';
import { UpdateEmployeeUseCase } from '../../../../application/uses-case/update-employees.use-case';
import {Request, Response} from 'express';

export class EmployeeController {

    constructor(
        private readonly createEmployeeUseCase: CreateEmployeeUseCase,
        private readonly updateEmployeeUseCase: UpdateEmployeeUseCase,
        private readonly deleteEmployeeUseCase: DeleteEmployeeUseCase,
        private readonly findOneEmployeeByIdUseCase: FindOneEmployeeByIdUseCase,
        private readonly findAllEmployeesUseCase: FindAllEmployeesUseCase,
        private readonly httpErrorHandler: HttpErrorHandler,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createEmployeesRequest] = CreateEmployeesRequest.validate(req)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }
        //* Use Case
        this.createEmployeeUseCase.execute(createEmployeesRequest!)
            .then((employee) => res.status(201).json(employee))
            .catch((err) => res.json(err));
    }

    update = (req: Request, res: Response) => {
        const [error, updateEmployeeRequest] = UpdateEmployeesRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.updateEmployeeUseCase.execute(updateEmployeeRequest!)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => res.json(err));
    }

    delete = (req: Request, res: Response) => {

        //* Use Case
        this.deleteEmployeeUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => res.json(err));
    }

    findOneById = (req: Request, res: Response) => {

        //* Use Case
        this.findOneEmployeeByIdUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee));
    }
    findAllEmployees = (req: Request, res: Response) => {

        const [error, paginationRequest] = PaginationRequest.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.findAllEmployeesUseCase.execute(paginationRequest!)
            .then((employee) => res.status(200).json(employee))
    }
}





