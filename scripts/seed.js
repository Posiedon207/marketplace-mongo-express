require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../src/models/User');
const Product = require('../src/models/Product');

const users = [
  { email: 'alice@example.com', password: 'password123', name: 'Alice Johnson' },
  { email: 'bob@example.com', password: 'password123', name: 'Bob Smith' },
  { email: 'charlie@example.com', password: 'password123', name: 'Charlie Davis' },
  { email: 'diana@example.com', password: 'password123', name: 'Diana Martinez' },
];

const products = [
  { title: 'Vintage Leather Jacket', price: 149.99, description: 'Classic brown leather jacket in excellent condition. Size M. Perfect for fall weather.' },
  { title: 'MacBook Pro 2020', price: 899.00, description: '13-inch, 16GB RAM, 512GB SSD. Lightly used, comes with original charger and box.' },
  { title: 'Acoustic Guitar', price: 299.50, description: 'Yamaha FG800 acoustic guitar. Great for beginners and intermediate players. Includes soft case.' },
  { title: 'Vintage Camera', price: 425.00, description: 'Canon AE-1 Program 35mm film camera with 50mm lens. Fully functional, tested.' },
  { title: 'Standing Desk', price: 350.00, description: 'Electric height-adjustable standing desk. 60x30 inches. Excellent condition, only 6 months old.' },
  { title: 'Road Bike', price: 650.00, description: 'Trek FX 3 hybrid bike. 21-speed, aluminum frame. Well maintained, perfect for commuting.' },
  { title: 'Coffee Maker', price: 89.99, description: 'Breville Precision Brewer. Programmable, stainless steel. Like new, barely used.' },
  { title: 'Leather Sofa', price: 799.00, description: '3-seater genuine leather sofa in brown. Very comfortable, minor wear on armrests.' },
  { title: 'PS5 Console', price: 449.99, description: 'PlayStation 5 disc edition. Includes controller and all cables. Excellent condition.' },
  { title: 'Wireless Headphones', price: 199.00, description: 'Sony WH-1000XM4 noise-cancelling headphones. Great battery life, includes case.' },
  { title: 'Electric Scooter', price: 380.00, description: 'Xiaomi Mi Pro 2 electric scooter. Max speed 25km/h, range 45km. Perfect for urban commuting.' },
  { title: 'Smart Watch', price: 275.00, description: 'Apple Watch Series 6, 44mm, GPS + Cellular. Space gray aluminum case with black sport band.' },
  { title: 'Dining Table Set', price: 525.00, description: 'Solid oak dining table with 4 chairs. Seats 6 comfortably. Excellent craftsmanship.' },
  { title: 'Espresso Machine', price: 320.00, description: 'Breville Barista Express. Built-in grinder, professional results at home. 2 years old.' },
  { title: 'Gaming Chair', price: 199.99, description: 'Secretlab Titan Evo 2022. Ergonomic design, adjustable armrests, lumbar support.' },
  { title: 'DSLR Camera', price: 875.00, description: 'Canon EOS 90D with 18-135mm lens. Low shutter count, pristine condition. Includes 2 batteries.' },
  { title: 'Mountain Bike', price: 720.00, description: 'Specialized Rockhopper 29er. Full suspension, hydraulic disc brakes. Trail ready.' },
  { title: 'Synthesizer', price: 450.00, description: 'Korg Minilogue XD analog synthesizer. 4-voice polyphonic, digital effects. Mint condition.' },
  { title: 'Office Chair', price: 285.00, description: 'Herman Miller Aeron chair (size B). Ergonomic mesh back, fully adjustable. Great condition.' },
  { title: 'Drone', price: 550.00, description: 'DJI Mini 3 Pro with remote controller. 4K camera, 34min flight time. Includes extra batteries.' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of users) {
      const hash = await bcrypt.hash(userData.password, 10);
      const user = await User.create({ ...userData, password: hash });
      createdUsers.push(user);
      console.log(`Created user: ${user.email}`);
    }

    // Create products (distribute among users)
    for (let i = 0; i < products.length; i++) {
      const seller = createdUsers[i % createdUsers.length];
      await Product.create({ ...products[i], seller: seller._id });
      console.log(`Created product: ${products[i].title}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log(`Created ${createdUsers.length} users and ${products.length} products`);
    console.log('\nTest credentials:');
    console.log('Email: alice@example.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
