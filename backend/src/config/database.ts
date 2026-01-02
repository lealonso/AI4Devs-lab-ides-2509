// Configuración de base de datos
import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

// Función para conectar a la base de datos
export async function connectDatabase() {
  try {
    await prisma.$connect();
    console.log('✅ Conectado a la base de datos');
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
    throw error;
  }
}

// Función para desconectar de la base de datos
export async function disconnectDatabase() {
  await prisma.$disconnect();
  console.log('Desconectado de la base de datos');
}

