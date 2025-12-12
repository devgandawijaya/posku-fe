// Hanya berisi interface / type
export interface Company {
    id: number;
    name: string;
    address: string;
    created_at: string;
    stores?: Store[];
    employees?: Employee[];
    customers?: Customer[];
  }
  
  export interface Store {
    id: number;
    company_id: number;
    company: Company;
    name: string;
    address: string;
  }
  
  export interface Employee {
    id: number;
    company_id: number;
    company: Company;
    store_id: number;
    store: Store;
    name: string;
    username: string;
    password: string;
    role: string;
  }
  
  export interface Customer {
    id: number;
    company_id: number;
    company: Company;
    name: string;
    email: string;
    phone?: string;
  }
  
  export interface LoginResponse {
    employee: Employee;
    token: string;
  }
  
  export interface LoginPayload {
    username: string;
    password: string;
  }
  