export class EmployeesBirthDate {

      public value: Date;
    
        constructor(
            value: Date
        ){
            this.value = value;
            this.validate();
        }
    
        private validate(){
            if( !this.value ) throw new Error("Fecha de nacimiento es requerida");
            if( this.value > new Date() ) throw new Error("Fecha de nacimiento no valida");
        }
}