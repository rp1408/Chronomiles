# Chronomiles ⌚

Chronomiles is a premium e-commerce platform dedicated to watch enthusiasts. It provides a seamless shopping experience with features ranging from product discovery to secure payments.

## 🚀 Features

### User Features
- **Authentication**: Secure Login and Signup powered by Firebase.
- **Product Discovery**: Browse watches by categories, brands, and featured collections.
- **Search & Filter**: Quickly find your favorite timepieces.
- **Shopping Cart**: Dynamic cart management using `react-use-cart`.
- **Wishlist**: Save your favorite items for later with `react-use-wishlist`.
- **Checkout & Payments**: Integrated Razorpay payment gateway for secure transactions.
- **Order History**: Track and view your past purchases.
- **Animated UI**: Smooth carousels and transitions using `react-alice-carousel`.

### Admin Features
- **Dashboard**: Overview of project statistics.
- **Product Management**: Add, update, and delete products from the inventory.
- **Order Tracking**: Manage user orders and statuses.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS
- **State Management**: React Context / Hooks
- **Backend/Database**: Firebase (Authentication & Firestore)
- **Payment Gateway**: Razorpay
- **Form Handling**: Formik & Yup
- **Notifications**: React Toastify
- **Communication**: NodeMailer & Twilio

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd login-signup
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
   - Add a web app and copy your configuration.
   - Update `src/Firebase.js` with your credentials.

4. **Set up Razorpay**
   - Get your API keys from [Razorpay Dashboard](https://dashboard.razorpay.com/).
   - Configure them in relevant payment components.

5. **Start the development server**
   ```bash
   npm start
   ```

## 📂 Project Structure

```text
src/
├── Components/
│   ├── Admin/                # Admin dashboard and management
│   ├── Functional-Components/ # Core e-commerce components (Cart, Checkout, etc.)
│   ├── Home/                 # Homepage sections
│   └── LoginSignup/          # Auth components
├── Firebase.js                # Firebase configuration
├── App.js                     # Main application routing
└── index.js                   # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
