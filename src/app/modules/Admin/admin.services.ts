import { UserStatus } from '../../../shared/enums';
import { adminSearchableFileds } from "./admin.constant";
import { calculatePagination } from "../../../helper/paginationHelper";
import { withTransaction } from '../../../database/pool';
import { AdminRepo } from './admin.repo';
import { UserRepo } from '../User/user.repo';

const getAdmins = async (params: any, options: any) => {
  const { meta, data } = await AdminRepo.search(params, options);
  return { meta, data };
};

const getAdminById = async (id: string) => {
  return await AdminRepo.getById(id);
};

const updateAdminDB = async (id: string, updatedData: any) => {
  return await AdminRepo.update(id, updatedData);
};

const deleteAdminDB = async (id: string) => {
  return await withTransaction(async (client) => {
    await AdminRepo.hardDelete(client, id);
    // no return value from hard delete, just success confirmation
    return null as any;
  });
};

const softDeleteFromDB = async (id: string) => {
  return await withTransaction(async (client) => {
    await AdminRepo.softDelete(client, id);
    return await AdminRepo.getById(id);
  });
};

export const adminService = {
  getAdmins,
  getAdminById,
  updateAdminDB,
  deleteAdminDB,
  softDeleteFromDB,
};
