# Real Estate Platform / Demo Edition

This repository is a full-stack demo version of a comprehensive real estate platform I developed from scratch.

While the original version of this project is currently live for a real business, I have specifically prepared this "Demo" edition for my GitHub portfolio. This version has been fully sanitized to remove sensitive data (customer information, environment variables, admin panels, etc.) while preserving the core architecture and design logic.

**Note:** You don't need to set up a database to run this project; it is designed to work out-of-the-box using mock API data.

## Tech Stack

**Frontend (Client):**
- **Framework:** Next.js (App Router)
- **Styling:** Vanilla CSS & CSS Modules. I opted for this approach to ensure maximum flexibility and full control over every pixel.
- **Features:** Dynamic listing filters, fully responsive design, SEO optimization, and premium aesthetics (Gradients, micro-animations, hover effects).

**Backend (Server):**
- **Framework:** NestJS. Implemented with a clean Controller-Service architecture.
- **Data Source:** Mock JSON Array. The original PostgreSQL (TypeORM) integration has been replaced with static data for easier demonstration.

## Getting Started

To try the project locally, just follow these simple steps:

1. Clone the repository and navigate to the folder:
```bash
git clone https://github.com/sevketcklft/Emlak.git
cd Emlak
```

2. Start the Backend:
```bash
cd server
npm install
npm run start:dev
```
*(The server will run at `http://localhost:3001`.)*

3. Open a new terminal and start the Frontend:
```bash
cd client
npm install
npm run dev
```
*(The UI will be available at `http://localhost:3000`.)*

## Privacy & Security Notes

- **Anonymized Data:** All personal identifiers (names, phone numbers, specific locations) have been replaced with generic "John Doe" style placeholders.
- **No Admin Panel:** For security reasons, the live admin dashboard, authentication logic, and real Cloudinary image upload workflows have been removed or mocked in this version.
- **Environment Variables:** All `.env` files have been cleared. Refer to `.env.example` files if you wish to add your own variables.

Building this project was a great journey into modern web architecture and UX design. If you have any questions or would like to contribute, feel free to reach out! ✌️
