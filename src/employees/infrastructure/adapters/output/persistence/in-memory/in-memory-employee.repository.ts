import { CreateEmployeesCommand } from "../../../../../domain/commands/create-employees.command";
import { EmployeesRepositoryPort } from "../../../../../domain/ports/output/employees-repository.port";
import { Employees } from "../../../../../domain/value-objects/employees";
import { EmployeesBirthDate } from "../../../../../domain/value-objects/employees-birthdate";
import { EmployeesFirstName } from "../../../../../domain/value-objects/employees-firstname";
import { EmployeesLastName } from "../../../../../domain/value-objects/employees-lastname";
import { EmployeesNotes } from "../../../../../domain/value-objects/employees-notes";
import { EmployeesPhoto } from "../../../../../domain/value-objects/employees-photo";
import { EmployeesId } from "../../../../../domain/value-objects/employes-id";
import { PaginationCommand } from '../../../../../../common/domain/commands/pagination.command';
import { UpdateEmployeesCommand } from '../../../../../domain/commands/update-employees.command';

export class InMemoryUserRepository implements EmployeesRepositoryPort {

    private employees: Employees[] = []

    async save(createEmployeeCommand: CreateEmployeesCommand): Promise<void> {
        const { firstname, lastname, birthdate, photo, notes } = createEmployeeCommand
        const employee: Employees = {
            id: new EmployeesId((this.employees.length + 1).toString()),
            firstname: new EmployeesFirstName(firstname.value),
            lastname: new EmployeesLastName(lastname.value),
            birthdate: new EmployeesBirthDate(birthdate.value),
            photo: new EmployeesPhoto(photo.value),
            notes: new EmployeesNotes(notes.value),

            mapToPrimitive: function (): { id: string; firstname: string; lastname: string; birthdate: Date; photo: string; notes: string; } {
                return {
                    id: this.id.value,
                    firstname: this.firstname.value,
                    lastname: this.lastname.value,
                    birthdate: this.birthdate.value,
                    photo: this.photo.value,
                    notes: this.notes.value,
                }
            }
        }

        this.employees.push(employee);
    }
    update(updateEmployeeCommand: UpdateEmployeesCommand): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async delete(employeeId: EmployeesId ): Promise<void> {
        this.employees = this.employees.filter((employee) => employee.id.value !== employeeId.value)
    }
    async findOneById(employeeId: EmployeesId): Promise<Employees | null> {
        return this.employees.find((employee) => employee.id.value === employeeId.value) ?? null;
    }
    async findAll(paginationCommand: PaginationCommand): Promise<Employees[] | null> {
        return this.employees
    }
}

