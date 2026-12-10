import { PaginationRequest } from "../../../common/application/dtos/requests/pagination.request";
import { PaginationCommand } from "../../../common/domain/commands/pagination.command";
import { PaginationLimit } from "../../../common/domain/value-objects/pagination-limit";
import { PaginationPage } from "../../../common/domain/value-objects/pagination-page";
import { EmployeesRepositoryPort } from "../../domain/ports/output/employees-repository.port";
import { EmployesResponse } from "../dtos/response/employees.response";

interface UseCase {
    execute(paginationRequest: PaginationRequest): Promise<EmployesResponse[] | null>
}

export class FindAllEmployeesUseCase implements UseCase {

    constructor(
        private readonly employeesRepositoryPort: EmployeesRepositoryPort
    ) { }

    async execute(paginationRequest: PaginationRequest): Promise<EmployesResponse[] | null> {
        const { limit = 10, page = 1 } = paginationRequest;
        const command = new PaginationCommand(
            new PaginationPage(page),
            new PaginationLimit(limit),
        )
        
        const employees = await this.employeesRepositoryPort.findAll(command);

        if (!employees) throw new Error("Empleados no existe");

        return employees.map((employee) => {
            const { ...data} = employee.mapToPrimitive()
            return data
        });
    }
}
