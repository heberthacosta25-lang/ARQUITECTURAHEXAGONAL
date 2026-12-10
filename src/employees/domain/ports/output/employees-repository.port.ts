import { PaginationCommand } from "../../../../common/domain/commands/pagination.command";
import { CreateEmployeesCommand } from "../../commands/create-employees.command";
import { UpdateEmployeesCommand } from "../../commands/update-employees.command";
import { Employees } from "../../value-objects/employees";
import { EmployeesId } from "../../value-objects/employes-id";

export abstract class EmployeesRepositoryPort {
     abstract save( createemployee: CreateEmployeesCommand ): Promise<void>;
        abstract update( updateemployeeCommand: UpdateEmployeesCommand ): Promise<void>;
        abstract delete( employeeId: EmployeesId ): Promise<void>;
        abstract findOneById( employeeId: EmployeesId ): Promise<Employees | null>;
        abstract findAll( paginationCommand: PaginationCommand ): Promise<Employees[] | null>;
    
}