export class EmployeesFirstName {

      public value: string;
    
        constructor(
            value: string
        ){
            this.value = value;
            this.validate();
        }
    
        private validate(){
            if( !this.value ) throw new Error("Nombre de usuario es requerido");
            if( this.value.length<5 ) throw new Error("Nombre no valido");
        }
}