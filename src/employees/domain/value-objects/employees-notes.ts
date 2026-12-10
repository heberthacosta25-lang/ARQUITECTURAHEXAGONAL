export class EmployeesNotes {

      public value: string;
    
        constructor(
            value: string
        ){
            this.value = value;
            this.validate();
        }
    
        private validate(){
            if( !this.value ) throw new Error("Notas de usuario es requerido");
        
        }
}