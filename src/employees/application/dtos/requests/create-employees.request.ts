
export class CreateEmployeesRequest {


    constructor(
        public lastname: string,
        public  firstname: string,
        public birthdate: Date,
        public photo: string,
        public notes: string,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeesRequest | undefined] {
        const { lastname, firstname, birthdate, photo, notes } = data;

        if(!lastname) return ["Apellido es requerido", undefined];
        if(!firstname) return ["Nombre es requerido", undefined];
        if(!birthdate) return ["Fecha de nacimiento es requerida", undefined];
        if(!photo) return ["Foto es requerida", undefined];
        if(!notes) return ["Notas son requeridas", undefined];

        return [undefined, new CreateEmployeesRequest(lastname, firstname, birthdate, photo, notes)]
    }

}