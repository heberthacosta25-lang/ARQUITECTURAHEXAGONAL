export class UpdateEmployeesRequest {


    constructor(
        public employeeId: string,
        public lastname: string,
        public  firstname: string,
        public birthdate: Date,
        public photo: string,
        public notes: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeesRequest | undefined] {
        const { employeeId, lastname, firstname, birthdate, photo, notes } = data;

        if(!employeeId) return ["ID del empleado es requerido", undefined];
        if(!lastname) return ["Apellido es requerido", undefined];
        if(!firstname) return ["Nombre es requerido", undefined];
        if(!birthdate) return ["Fecha de nacimiento es requerida", undefined];
        if(!photo) return ["Foto es requerida", undefined];
        if(!notes) return ["Notas son requeridas", undefined];

        return [undefined, new UpdateEmployeesRequest( employeeId, lastname, firstname, birthdate, photo, notes)]
    }

}