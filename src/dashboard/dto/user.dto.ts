import { Company } from '@prisma/client';

export class UserDto {
  id: number;
  name: string;
  email: string;
  company?: Company;
}
