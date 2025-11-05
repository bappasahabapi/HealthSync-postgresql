import { UserRole } from '../../../shared/enums';
import bcrypt from "bcryptjs";
import { withTransaction } from '../../../database/pool';
import { UserRepo } from './user.repo';
import { AdminRepo } from '../Admin/admin.repo';



const createAdmin = async (payload: any) => {
  const saltRounds = 12;

   const hashedPassword = bcrypt.hashSync(payload.password, saltRounds);

  const userData = {
    email: payload?.admin?.email,
    password: hashedPassword,
    role: UserRole.ADMIN as UserRole,
  };

  const result = await withTransaction(async (client) => {
    await UserRepo.create(client, userData);
    const createdAdmin = await AdminRepo.create(client, payload.admin);
    return createdAdmin;
  });

  return result;
};

export const userService = { createAdmin };



// {
//   data: {
//     password: '123456',
//     admin: {
//       name: 'admin',
//       email: 'admin@gmail.com',
//       contactNumber: '012345678911'
//     }
//   }
// }