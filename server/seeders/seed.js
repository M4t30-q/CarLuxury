import bcrypt from 'bcryptjs';
import sequelize from '../config/db.js';
import { User, Vehicle, Inquiry } from '../models/index.js';

async function seed() {
    await sequelize.sync({ force: true });
    console.log('🗄️  Database synced');

    // Admin user
    const adminPass = await bcrypt.hash('admin123', 10);
    await User.create({
        name: 'Administrador',
        email: 'admin@carluxury.com',
        password: adminPass,
        role: 'admin',
        phone: '+1 (555) 000-0001',
    });

    // Demo client
    const clientPass = await bcrypt.hash('client123', 10);
    await User.create({
        name: 'Carlos Mendez',
        email: 'carlos@email.com',
        password: clientPass,
        role: 'client',
        phone: '+1 (555) 000-0002',
    });

    console.log('👤 Users seeded');

    // Vehicles
    const vehicles = [
        {
            title: 'Mercedes-Benz AMG GT',
            brand: 'Mercedes-Benz',
            model: 'AMG GT',
            year: 2024,
            price: 162900,
            mileage: 1200,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'El Mercedes-AMG GT combina un rendimiento excepcional con un lujo incomparable. Motor V8 biturbo de 577 HP, tracción trasera y una experiencia de conducción que define la excelencia alemana.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
                'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'Porsche 911 Turbo S',
            brand: 'Porsche',
            model: '911 Turbo S',
            year: 2024,
            price: 230700,
            mileage: 800,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'El icónico 911 Turbo S alcanza los 100 km/h en 2.7 segundos. Motor bóxer biturbo de 640 HP, tracción integral y tecnología de pista para la calle.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'BMW M8 Competition',
            brand: 'BMW',
            model: 'M8 Competition',
            year: 2024,
            price: 139900,
            mileage: 3500,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'Gran turismo de alto rendimiento con motor V8 biturbo de 617 HP. Tracción integral M xDrive, interior premium y tecnología de vanguardia.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
                'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'Audi RS e-tron GT',
            brand: 'Audi',
            model: 'RS e-tron GT',
            year: 2024,
            price: 164900,
            mileage: 500,
            transmission: 'Automática',
            fuelType: 'Eléctrico',
            description: 'El futuro del rendimiento eléctrico. 637 HP de potencia instantánea, diseño espectacular y autonomía de hasta 472 km. La era eléctrica del lujo.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&q=80',
                'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'Range Rover Autobiography',
            brand: 'Land Rover',
            model: 'Range Rover',
            year: 2024,
            price: 198000,
            mileage: 2000,
            transmission: 'Automática',
            fuelType: 'Diésel',
            description: 'El SUV de lujo definitivo. Interior de primera clase, capacidad todoterreno incomparable y presencia imponente en la carretera.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
                'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=800&q=80',
            ],
            featured: false,
        },
        {
            title: 'Lamborghini Huracán EVO',
            brand: 'Lamborghini',
            model: 'Huracán EVO',
            year: 2023,
            price: 287400,
            mileage: 4200,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'Motor V10 de 640 HP naturalmente aspirado. Tracción integral, aerodinámica activa y un rugido que eriza la piel. Pura emoción italiana.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
                'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'Tesla Model S Plaid',
            brand: 'Tesla',
            model: 'Model S Plaid',
            year: 2024,
            price: 108990,
            mileage: 1000,
            transmission: 'Automática',
            fuelType: 'Eléctrico',
            description: 'El sedán más rápido del mundo. Tri-motor con 1,020 HP, 0-100 km/h en 2.1 segundos y autonomía de 600+ km. El futuro es ahora.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
                'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&q=80',
            ],
            featured: false,
        },
        {
            title: 'Ferrari Roma',
            brand: 'Ferrari',
            model: 'Roma',
            year: 2023,
            price: 245000,
            mileage: 6800,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'La dolce vita moderna. Motor V8 biturbo de 612 HP con la elegancia atemporal del diseño italiano. Un GT que redefine la belleza.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80',
                'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
            ],
            featured: false,
        },
        {
            title: 'Bentley Continental GT',
            brand: 'Bentley',
            model: 'Continental GT',
            year: 2024,
            price: 225000,
            mileage: 1500,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'Artesanía británica en su máxima expresión. Motor W12 de 659 HP, interior en cuero y madera hechos a mano, y un confort de viaje insuperable.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80',
                'https://images.unsplash.com/photo-1580274455191-1c62238ce452?w=800&q=80',
            ],
            featured: true,
        },
        {
            title: 'Maserati MC20',
            brand: 'Maserati',
            model: 'MC20',
            year: 2024,
            price: 212000,
            mileage: 900,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'El renacimiento de Maserati. Motor Nettuno V6 biturbo de 621 HP diseñado con tecnología de F1. Chasis de fibra de carbono y puertas mariposa.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
                'https://images.unsplash.com/photo-1580274455191-1c62238ce452?w=800&q=80',
            ],
            featured: false,
        },
        {
            title: 'Lexus LC 500',
            brand: 'Lexus',
            model: 'LC 500',
            year: 2023,
            price: 97500,
            mileage: 12000,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'Gran turismo japonés con motor V8 de 471 HP naturalmente aspirado. Diseño deslumbrante, fiabilidad legendaria y un interior que es pura obra de arte.',
            status: 'available',
            images: [
                'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80',
                'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
            ],
            featured: false,
        },
        {
            title: 'Aston Martin DB11',
            brand: 'Aston Martin',
            model: 'DB11',
            year: 2023,
            price: 205000,
            mileage: 8500,
            transmission: 'Automática',
            fuelType: 'Gasolina',
            description: 'Elegancia británica pura. Motor V8 biturbo de 528 HP, líneas esculturales y un interior artesanal. El auto de un caballero moderno.',
            status: 'sold',
            images: [
                'https://images.unsplash.com/photo-1596468138838-6fa6863ea14b?w=800&q=80',
                'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
            ],
            featured: false,
        },
    ];

    await Vehicle.bulkCreate(vehicles);
    console.log('🚗 Vehicles seeded');

    // Sample inquiries
    await Inquiry.bulkCreate([
        {
            userId: 2,
            vehicleId: 1,
            type: 'purchase',
            name: 'Carlos Mendez',
            email: 'carlos@email.com',
            phone: '+1 (555) 000-0002',
            message: 'Estoy interesado en el Mercedes-AMG GT. ¿Podríamos agendar una prueba de manejo?',
            status: 'pending',
        },
        {
            userId: 2,
            vehicleId: 6,
            type: 'financing',
            name: 'Carlos Mendez',
            email: 'carlos@email.com',
            phone: '+1 (555) 000-0002',
            message: 'Me gustaría conocer las opciones de financiamiento para el Lamborghini Huracán.',
            status: 'reviewed',
        },
        {
            userId: null,
            vehicleId: null,
            type: 'contact',
            name: 'Ana García',
            email: 'ana@email.com',
            phone: '+1 (555) 000-0003',
            message: '¿Cuál es su horario de atención? Me gustaría visitar el showroom.',
            status: 'pending',
        },
    ]);
    console.log('📋 Inquiries seeded');

    console.log('\n✅ Database seeded successfully!');
    console.log('   Admin:  admin@carluxury.com / admin123');
    console.log('   Client: carlos@email.com / client123\n');
    process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
