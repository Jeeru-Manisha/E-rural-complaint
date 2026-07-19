import { PrismaClient } from '../generated/prisma/client';
import dotenv from 'dotenv';

dotenv.config();

export const prisma = new PrismaClient();
export { Role, ComplaintStatus, NotificationChannel, NotificationStatus } from '../generated/prisma/client';
export default prisma;
