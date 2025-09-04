# SecureBank - Angular Frontend

A modern, responsive banking application frontend built with Angular 20.2.1 and Angular Material, designed to work with your microservices-based banking backend.

## 🚀 Features

### Authentication & Security
- **JWT-based Authentication** with automatic token management
- **Role-based Access Control** (CUSTOMER, EMPLOYEE, ADMIN)
- **OTP Verification** for enhanced security
- **Route Guards** for protected pages
- **HTTP Interceptors** for API calls and error handling

### Customer Features
- **Dashboard** with account overview and balance display
- **Account Management** - view all accounts with detailed information
- **Money Transfers** - internal and external transfers with step-by-step wizard
- **Transaction History** - comprehensive transaction listing with filtering
- **Profile Management** - personal information and security settings
- **Real-time Updates** - polling for account balance and transaction updates

### Employee Features
- **Customer Management** - view and manage customer accounts
- **Account Administration** - monitor and manage bank accounts
- **Payment Monitoring** - track all payment transactions
- **Audit Logs** - view system activity and security logs
- **Statistics Dashboard** - overview of system metrics

### Admin Features
- **User Management** - comprehensive user administration
- **System Health Monitoring** - real-time system status
- **Advanced Analytics** - detailed system statistics
- **Audit Trail** - complete system activity logging
- **System Settings** - configuration management

### UI/UX Features
- **Modern Design** with Angular Material components
- **Responsive Layout** optimized for desktop, tablet, and mobile
- **Intuitive Navigation** with role-based menus
- **Loading States** and error handling
- **Accessibility** compliant design
- **Dark/Light Theme** support (Angular Material themes)

## 🛠️ Technology Stack

- **Angular**: 20.2.1
- **Node.js**: v22.19.0
- **Angular Material**: Latest version
- **TypeScript**: Strict mode enabled
- **SCSS**: For custom styling
- **RxJS**: For reactive programming
- **Angular Router**: For navigation and lazy loading

## 📋 Prerequisites

Before running this application, ensure you have:

1. **Node.js** v22.19.0 or higher
2. **npm** (comes with Node.js)
3. **Angular CLI** 20.2.1
4. **Your Banking Backend** running on `http://localhost:8080`

## 🚀 Installation & Setup

### 1. Clone and Navigate
```bash
cd banking-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
ng serve
```

The application will be available at `http://localhost:4200`

### 4. Build for Production
```bash
ng build --configuration production
```

## 🔧 Configuration

### Environment Configuration
The application uses environment files for configuration:

- `src/environments/environment.ts` - Development settings
- `src/environments/environment.development.ts` - Development settings
- `src/environments/environment.production.ts` - Production settings

### API Configuration
Update the API URL in the environment files:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080' // Your backend API gateway URL
};
```

## 📱 Usage Guide

### Customer Login
1. Navigate to the login page
2. Enter your username and password
3. Complete OTP verification if required
4. Access your personalized dashboard

### Making Transfers
1. Click "Transfer Money" from the dashboard
2. Select transfer type (Internal/External)
3. Choose source account and enter destination details
4. Enter amount and description
5. Review and confirm the transfer

### Employee/Admin Access
1. Login with employee/admin credentials
2. Access role-specific dashboard
3. Use management tools for customer/account administration
4. Monitor system activity and audit logs

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── guards/             # Route guards
│   │   ├── interceptors/       # HTTP interceptors
│   │   ├── models/             # TypeScript interfaces
│   │   └── services/           # API services
│   ├── features/               # Feature modules
│   │   ├── auth/              # Authentication
│   │   ├── customer/          # Customer features
│   │   ├── employee/          # Employee features
│   │   └── admin/             # Admin features
│   ├── shared/                # Shared components
│   └── app.config.ts          # App configuration
├── environments/               # Environment configurations
└── styles.scss                # Global styles
```

## 🔐 Security Features

- **JWT Token Management**: Automatic token refresh and storage
- **Route Protection**: Guards prevent unauthorized access
- **HTTP Interceptors**: Add authentication headers and handle errors
- **Role-based UI**: Different interfaces for different user roles
- **Secure Storage**: Tokens stored in localStorage with proper handling

## 📊 API Integration

The frontend integrates with your microservices backend through:

- **Auth Service**: `/auth/**` - Authentication and OTP
- **Customer Service**: `/customer/**` - Customer management
- **Account Service**: `/account/**` - Account operations
- **Payment Service**: `/payment/**` - Payment processing
- **Audit Service**: `/audit/**` - Audit logging
- **Notification Service**: `/notification/**` - Notifications

## 🎨 Customization

### Themes
The application uses Angular Material's theming system. You can customize colors by modifying the theme files in `src/styles.scss`.

### Styling
- Global styles: `src/styles.scss`
- Component-specific styles: Inline in each component
- Material Design: Follows Material Design principles

## 🧪 Testing

### Unit Tests
```bash
ng test
```

### E2E Tests
```bash
ng e2e
```

## 📦 Deployment

### Build for Production
```bash
ng build --configuration production
```

### Docker Deployment
```dockerfile
FROM nginx:alpine
COPY dist/banking-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your backend allows requests from `http://localhost:4200`
2. **API Connection**: Verify your backend is running on port 8080
3. **Authentication**: Check JWT token configuration in your backend
4. **Build Errors**: Ensure all dependencies are installed with `npm install`

### Development Tips

- Use Angular DevTools for debugging
- Check browser console for API errors
- Verify environment configuration
- Test with different user roles

## 📈 Performance Optimization

- **Lazy Loading**: Feature modules are loaded on demand
- **Tree Shaking**: Unused code is eliminated in production builds
- **Optimized Bundles**: Angular CLI optimizes bundle sizes
- **Caching**: HTTP interceptors implement proper caching strategies

## 🤝 Contributing

1. Follow Angular style guide
2. Use TypeScript strict mode
3. Write unit tests for new features
4. Update documentation for API changes

## 📄 License

This project is part of the SecureBank application suite.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Verify backend service status
4. Check browser console for errors

---

**Note**: This frontend is designed to work with your specific microservices backend. Ensure all backend services are running and properly configured before testing the frontend application.
