import { EmployeesRepositoryPort } from "../../domain/ports/output/employees-repository.port";
import { EmployeesId } from "../../domain/value-objects/employes-id";
import { EmployesResponse } from "../dtos/response/employees.response";

interface UseCase {
    execute(employeeId: string): Promise<EmployesResponse | null>
}

export class FindOneEmployeeByIdUseCase implements UseCase {

    constructor(
        private readonly employeesRepositoryPort: EmployeesRepositoryPort
    ) { }

    async execute(employeeId: string): Promise<EmployesResponse | null> {
        const employee = await this.employeesRepositoryPort.findOneById(new EmployeesId(employeeId  ));

        if (!employee) throw new Error("Empleado no existe")

        const { ...data } = employee.mapToPrimitive();

        return data;
    }
}
