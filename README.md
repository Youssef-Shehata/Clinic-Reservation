# Clinic Reservation System

A comprehensive Node.js-based system for managing clinic appointments,
doctor schedules, and patient reservations.
Built with Express.js, PostgreSQL, WebSockets for real-time updates,
and integrated with modern tools for logging, monitoring, and authentication.
This is meant for practice only and not production use.

## Features

### Core Functionality

- **Doctor Management**: CRUD operations for doctors, including working hours and branch assignments
- **Branch Management**: Manage clinic branches and their locations
- **Session Management**: Handle appointment sessions
- **Reservation System**: Book appointments with real-time availability checking
- **WebSocket Integration**: Real-time updates for reservation status and branch/doctor selection

### Quality Assurance

- **Input Validation**: Zod-based schema validation for all inputs
- **Logging**: Winston-based structured logging with file and console outputs
- **Monitoring**: Prometheus metrics for performance tracking
- **Error Handling**: Global error middleware with detailed logging

### Developer Experience

- **API Documentation**: Swagger UI for interactive API docs
- **Search & Pagination**: Querying for doctors and reservations

## Prerequisites

- Node.js 18+
- PostgreSQL 12+
- pnpm (recommended) or npm
- Google OAuth credentials (for authentication)

## Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/your-username/clinic-reservation.git
   cd clinic-reservation
   ```

2. **Install dependencies**:

   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:

   ```env
   PORT=8080
   DATABASE_URL=postgresql://user:password@localhost:5432/clinic_db
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   SESSION_SECRET=your_session_secret
   FRONTURL=http://localhost:3000
   LOG_LEVEL=info
   ```

4. **Set up the database**:

   ```bash
   pnpm run migrate up
   ```

## Usage

### Development

```bash
pnpm run dev
```

Starts the server with nodemon for hot reloading.

### Production

```bash
pnpm run start
```

Runs database migrations and starts the server.

### API Documentation

Visit `http://localhost:8080/api-docs` for interactive Swagger documentation.

### Health Check

- Health endpoint: `GET /health`
- Metrics endpoint: `GET /health/metrics` (Prometheus format)

## API Endpoints

### Doctors

- `GET /doctors?search=name&page=1&limit=10` - List doctors with search/pagination
- `POST /doctors` - Create doctor
- `PUT /doctors/:id` - Update doctor
- `DELETE /doctors/:id` - Delete doctor

### Branches

- `GET /branches` - List branches
- `POST /branches` - Create branch
- `PUT /branches/:id` - Update branch
- `DELETE /branches/:id` - Delete branch

### Reservations

- `GET /reservations` - List reservations
- `POST /reservations` - Create reservation
- `GET /reservations/by-date` - Get reservations by date

### Working Hours

- `GET /workinghours` - List working hours
- `POST /workinghours` - Create working hours
- `PUT /workinghours/:id` - Update working hours
- `DELETE /workinghours/:id` - Delete working hours

### Sessions

- `GET /sessions` - List sessions
- `POST /sessions` - Create session
- `PUT /sessions/:id` - Update session
- `DELETE /sessions/:id` - Delete session

## WebSocket Events

The system uses WebSockets for real-time client-server communication:

- **SELECT_DATE**: Send date to get available branches
- **SELECT_BRANCH**: Send branch to get available times
- **SELECT_TIME**: Send time to get available doctors

## Database Schema

- **doctors**: Doctor profiles
- **branches**: Clinic locations
- **workinghours**: Doctor schedules per branch/day
- **sessions**: Appointment sessions
- **reservations**: Booked appointments

## Monitoring & Logging

- **Logs**: Stored in `logs/` directory (error.log, combined.log)

## License

MIT License - see [LICENSE](LICENSE) file for details.
