import { EmployeesBirthDate } from "../value-objects/employees-birthdate";
import { EmployeesFirstName } from "../value-objects/employees-firstname";
import { EmployeesLastName } from "../value-objects/employees-lastname";
import { EmployeesNotes } from "../value-objects/employees-notes";
import { EmployeesPhoto } from "../value-objects/employees-photo";


export class CreateEmployeesCommand {
    constructor(
       
        public firstname: EmployeesFirstName,
        public lastname: EmployeesLastName,
        public birthdate: EmployeesBirthDate,
        public photo: EmployeesPhoto,
        public notes: EmployeesNotes
    ){} 
}
