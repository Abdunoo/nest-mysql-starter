import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { sql } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { roles, users } from './schema';

dotenv.config();

const adminUser = {
  name: 'Super Admin',
  email: 'admin@example.com',
  password: 'admin123',
  roleId: 1, // admin role
};

const demoUser = {
  name: 'Demo User',
  email: 'user@example.com',
  password: 'user123',
  roleId: 2, // user role
};

async function seed() {
  const connection = await mysql.createConnection({
    uri: process.env.DATABASE_URL,
  });

  const db = drizzle({ client: connection });

  try {
    console.log('🌱 Starting database seeding...');

    // Seed roles
    console.log('📝 Seeding roles...');
    await db
      .insert(roles)
      .values([
        { id: 1, name: 'admin' },
        { id: 2, name: 'user' },
      ])
      .onDuplicateKeyUpdate({ set: { id: sql`id` } });

    // Seed admin user
    console.log('👤 Seeding admin user...');
    const hashedAdminPassword = await bcrypt.hash(adminUser.password, 10);
    await db
      .insert(users)
      .values({
        name: adminUser.name,
        email: adminUser.email,
        password: hashedAdminPassword,
        roleId: adminUser.roleId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onDuplicateKeyUpdate({ set: { id: sql`id` } });

    // Seed demo user
    console.log('👤 Seeding demo user...');
    const hashedDemoPassword = await bcrypt.hash(demoUser.password, 10);
    await db
      .insert(users)
      .values({
        name: demoUser.name,
        email: demoUser.email,
        password: hashedDemoPassword,
        roleId: demoUser.roleId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onDuplicateKeyUpdate({ set: { id: sql`id` } });

    console.log('✅ Database seeding completed successfully!');
    console.log('📋 Default accounts:');
    console.log('   Admin: admin@example.com / admin123');
    console.log('   User:  user@example.com / user123');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await connection.end();
  }
}

seed();
