export class EmployesResponse {

    constructor(
        public id: string,
        public lastname: string,
        public firstname: string,
        public birthdate: Date,
        public photo: string,
        public notes: string
    ) { }  
 }