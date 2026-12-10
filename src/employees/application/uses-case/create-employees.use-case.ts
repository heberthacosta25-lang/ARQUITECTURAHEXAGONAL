import { CreateEmployeesCommand } from "../../domain/commands/create-employees.command";
import { EmployeesRepositoryPort}from '../../domain/ports/output/employees-repository.port';
import { EmployeesBirthDate } from "../../domain/value-objects/employees-birthdate";
import { EmployeesFirstName } from "../../domain/value-objects/employees-firstname";
import { EmployeesLastName } from "../../domain/value-objects/employees-lastname";
import { EmployeesNotes } from "../../domain/value-objects/employees-notes";
import { EmployeesPhoto } from "../../domain/value-objects/employees-photo";
import { CreateEmployeesRequest } from "../dtos/requests/create-employees.request";

interface UseCase {
    execute(  createEmployeesRequest: CreateEmployeesRequest  ): Promise<void>
}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeesRepositoryPort: EmployeesRepositoryPort
    ){}

    async execute(createEmployeesRequest: CreateEmployeesRequest): Promise<void> {
        const {  lastname, firstname, birthdate, photo, notes } = createEmployeesRequest;
        
        

        const command = new CreateEmployeesCommand(
           
            new EmployeesFirstName(firstname),
            new EmployeesLastName(lastname),
            new EmployeesBirthDate(birthdate),
            new EmployeesPhoto(photo),
            new EmployeesNotes(notes)
        );
        
        return this.employeesRepositoryPort.save(command)
    }
}