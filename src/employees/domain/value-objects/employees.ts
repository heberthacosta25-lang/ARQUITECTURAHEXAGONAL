
import { EmployeesBirthDate } from "./employees-birthdate";
import { EmployeesFirstName } from "./employees-firstname";
import { EmployeesLastName } from "./employees-lastname";
import { EmployeesNotes } from "./employees-notes";
import { EmployeesPhoto } from "./employees-photo";
import { EmployeesId } from "./employes-id";

export class Employees{


    public id: EmployeesId;
    public firstname: EmployeesFirstName;
    public lastname: EmployeesLastName;
    public birthdate: EmployeesBirthDate;
    public photo: EmployeesPhoto;
    public notes: EmployeesNotes;

    constructor(
        id: EmployeesId,
        firstname: EmployeesFirstName,
        lastname: EmployeesLastName,
        birthdate: EmployeesBirthDate,
        photo: EmployeesPhoto,
        notes: EmployeesNotes
    ) {
        this.id = id  ;
        this.firstname = firstname;
        this.lastname = lastname;
        this.birthdate = birthdate;
        this.photo = photo;
        this.notes = notes;
      
    }

    public mapToPrimitive() {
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