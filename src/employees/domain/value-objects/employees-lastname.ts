export class EmployeesLastName {

      public value: string;
    
        constructor(
            value: string
        ){
            this.value = value;
            this.validate();
        }
    
        private validate(){
            if( !this.value ) throw new Error("Apellido de usuario es requerido");
            if( this.value.length<5 ) throw new Error("Apellido no valido");
        }
}