import { EmployeesRepositoryPort } from "../../domain/ports/output/employees-repository.port"
import { EmployeesId } from "../../domain/value-objects/employes-id"

interface UseCase {
    execute(  userId: string  ): Promise<void>
}

export class DeleteEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeesRepositoryPort: EmployeesRepositoryPort
    ){}

    async execute(employeeId: string): Promise<void> {
        return this.employeesRepositoryPort.delete( new EmployeesId(employeeId  ) )
        }
    }