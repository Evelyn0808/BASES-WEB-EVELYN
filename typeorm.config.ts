import { config } from 'dotenv';
import { DataSource } from 'typeorm';

// Carga el archivo .env.development buscando directamente en la raíz de forma relativa
config({
    override: true,
    path: './.env.development', // 🛠️ Cambiado a ruta relativa directa
    debug: true 
});

// 👇 IMPORTACIÓN DIRECTA DE LA ENTIDAD (Déjala tal cual, esta ya funciona)
import { User } from './src/modules/users/entities/user.entity'; 

export default new DataSource({
    type: 'postgres',
    host: process.env.HOST,
    port: +(process.env.PORT ?? 5432), 
    username: process.env.DB_USERNAME || process.env.USERNAME, 
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    synchronize: false, 
    entities: [User], 
    migrations: ['./src/database/migrations/*.ts'] 
});