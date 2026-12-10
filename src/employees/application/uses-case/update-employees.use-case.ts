
import { UpdateEmployeesCommand } from "../../domain/commands/update-employees.command";
import { EmployeesRepositoryPort } from "../../domain/ports/output/employees-repository.port";
import { EmployeesBirthDate } from "../../domain/value-objects/employees-birthdate";
import { EmployeesFirstName } from "../../domain/value-objects/employees-firstname";
import { EmployeesLastName } from "../../domain/value-objects/employees-lastname";
import { EmployeesNotes } from "../../domain/value-objects/employees-notes";
import { EmployeesPhoto } from "../../domain/value-objects/employees-photo";
import { EmployeesId } from "../../domain/value-objects/employes-id";
import { UpdateEmployeesRequest } from "../dtos/requests/update-employees.request";

interface UseCase {
    execute(  updateemployeeRequest: UpdateEmployeesRequest  ): Promise<void>
}

export class UpdateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeesRepositoryPort: EmployeesRepositoryPort
    ){}

    async execute(updateemployeesRequest: UpdateEmployeesRequest): Promise<void> {
        const { employeeId,  firstname,lastname, birthdate, photo, notes } = updateemployeesRequest;
        
        const command = new UpdateEmployeesCommand(
            new EmployeesId(employeeId),
            new EmployeesFirstName(firstname),
            new EmployeesLastName(lastname),
            new EmployeesBirthDate(birthdate),
            new EmployeesPhoto(photo),
            new EmployeesNotes(notes)
        );
        
        return this.employeesRepositoryPort.update(command)
    }
}
