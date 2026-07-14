export interface CreateLoginDetails {
  username: string;
  password: string;
  confirmPassword: string;
}

export interface EmployeeData {
  firstName: string;
  middleName?: string;
  lastName: string;
  employeeId: string;
  photoPath?: string;
  createLogin?: CreateLoginDetails;
}
