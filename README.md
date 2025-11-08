# Node.js MongoDB Server

This project is a Node.js server application that provides RESTful APIs for managing users, orders, and products using MongoDB as the database. 

## Features

- User management (create, retrieve, update, delete)
- Order management (create, retrieve, update, delete)
- Product management (create, retrieve, update, delete)
- Authentication middleware

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd node-mongo-server
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string and other environment variables:
   ```
   MONGODB_URI=<your-mongodb-connection-string>
   SECRET_KEY=<your-secret-key>
   ```

## Usage

To start the server, run:
```
npm start
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

### Users
- `POST /api/users` - Create a new user
- `GET /api/users` - Retrieve all users
- `GET /api/users/:id` - Retrieve a user by ID
- `PUT /api/users/:id` - Update a user by ID
- `DELETE /api/users/:id` - Delete a user by ID

### Orders
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Retrieve all orders
- `GET /api/orders/:id` - Retrieve an order by ID
- `PUT /api/orders/:id` - Update an order by ID
- `DELETE /api/orders/:id` - Delete an order by ID

### Products
- `POST /api/products` - Create a new product
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve a product by ID
- `PUT /api/products/:id` - Update a product by ID
- `DELETE /api/products/:id` - Delete a product by ID

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.