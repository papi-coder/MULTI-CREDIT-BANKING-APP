
```markdown
# Multi-Credit Banking App 🏦

A full-stack banking application with:
- **Frontend**: React Native (Expo)
- **Backend**: Node.js + Express + MongoDB

![App Screenshot./screenshots/splash1.jpg)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo Go app (for mobile testing)
- MongoDB Atlas account (or local MongoDB)

---

## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/Codekvnq/MULTI-CREDIT-BANKING-APP.git
cd MULTI-CREDIT-BANKING-APP
```

### 2. Frontend Setup (Expo)
```bash
# Install dependencies
npm install

# Start the Expo development server
npx expo start
```
- Scan the QR code with **Expo Go** (Android/iOS) or use an emulator
- Development options:
  - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
  - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
  - [Expo Go](https://expo.dev/go)

### 3. Backend Setup (Node.js)
```bash
# Navigate to backend folder first!
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```
Edit the `.env` file with your credentials:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

```bash
# Start the backend server
npm start
```

---

## 📱 Features
- User authentication (login/signup)
- Account balance overview
- Fund transfers
- Transaction history
- Secure JWT authentication

---

## 📸 Screenshots

<table>
  <tr>
    <td width="25%"><strong>Splashscreen</strong></td>
    <td width="25%"><strong>Login Screen</strong></td> 
    <td width="25%"><strong>Dashboard</strong></td>
    <td width="25%"><strong>Transactions</strong></td>
  </tr>
  <tr>
    <td><img src="./screenshots/splash1.jpg" width="100%"></td>
    <td><img src="./screenshots/loginscreen.jpg" width="100%"></td>
    <td><img src="./screenshots/homepage.PNG" width="100%"></td>
    <td><img src="./screenshots/accountpage.PNG" width="100%"></td>
  </tr>
</table>

---

## 📂 Project Structure
```plaintext
MULTI-CREDIT-BANKING-APP/
├── app/               # Expo frontend (entry point)
│   ├── components/    # React components
│   ├── screens/       # App screens
│   └── ...            # Expo project files
├── backend/           # Node.js server
│   ├── controllers/   # Business logic
│   ├── models/        # MongoDB models
│   ├── routes/        # API endpoints
│   ├── .env           # Environment config
│   └── server.js      # Server entry
├── screenshots/       # App previews
└── README.md
```

---

## ⚠️ Troubleshooting
**Backend not starting?**
- Make sure you're in the `backend` folder before running `npm start`
- Verify MongoDB connection string in `.env`
- Check if port 5000 is available

**Frontend not connecting?**
- Ensure backend is running (`http://localhost:5000`)
- Update API URLs in frontend code to match your backend

---

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Learn More
To learn more about Expo development:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Guides](https://reactnative.dev/docs/getting-started)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
```

