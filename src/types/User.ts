export interface User {
    id: number;
    firstname: string;
    lastname: string;
    createdAt?: string;
    updatedAt?: string;
  }
  
  export interface CreateUserDto {
    firstname: string;
    lastname: string;
  }
  
  export interface UpdateUserDto {
    firstname?: string;
    lastname?: string;
  }