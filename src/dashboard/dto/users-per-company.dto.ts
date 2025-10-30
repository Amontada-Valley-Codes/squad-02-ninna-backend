import { UserDto } from './user.dto';

export class UsersPerCompanyDto {
  companyName: string;
  totalUsers: number;
  users: UserDto[];
}
