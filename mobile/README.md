# FIR Tracker Mobile App

A Flutter-based mobile application for the FIR History & Case Tracking System. This app allows citizens to file FIRs, track their case status, and access their FIR history.

## Features

- **User Authentication**: OTP-based login system
- **FIR Filing**: Easy form to file new FIRs with incident details
- **Case Tracking**: View all filed FIRs with current status
- **Profile Management**: User profile with theme preferences
- **Multi-language Support**: Support for English and Hindi
- **Dark/Light Theme**: Theme switching capability

## Tech Stack

- **Flutter**: Cross-platform mobile development framework
- **Provider**: State management
- **Shared Preferences**: Local storage for user preferences
- **HTTP Client**: For API communication (to be implemented)
- **Material Design**: Modern UI components

## Project Structure

```
lib/
├── main.dart          # Application entry point
├── app.dart          # Main app widget
├── models/           # Data models
│   ├── user_model.dart
│   └── fir_model.dart
├── providers/        # State management
│   ├── auth_provider.dart
│   ├── fir_provider.dart
│   └── theme_provider.dart
├── screens/          # Main screens
│   ├── splash_screen.dart
│   ├── login_screen.dart
│   ├── home_screen.dart
│   ├── fir_list_screen.dart
│   ├── file_fir_screen.dart
│   └── profile_screen.dart
├── widgets/          # Reusable widgets
│   ├── phone_input_field.dart
│   ├── otp_input_field.dart
│   └── fir_card.dart
└── theme/            # Theme configuration
    └── app_theme.dart
```

## Getting Started

### Prerequisites

- Flutter SDK (version 3.0.0 or higher)
- Android Studio or VS Code with Flutter extension
- Android emulator or physical device

### Installation

1. Navigate to the mobile directory:
```bash
cd fir-system/mobile
```

2. Install dependencies:
```bash
flutter pub get
```

3. Run the app:
```bash
flutter run
```

### Building for Production

#### Android
```bash
flutter build apk --release
```

#### iOS
```bash
flutter build ios --release
```

## API Integration

The app is designed to work with the NestJS backend API. Update the API base URL in the providers when the backend is ready.

### Environment Variables

Create a `.env` file in the mobile directory:

```
API_BASE_URL=http://localhost:4000
```

## Features in Detail

### Authentication
- OTP-based phone number verification
- JWT token management
- Automatic session persistence

### FIR Management
- Create new FIR with detailed incident information
- View all filed FIRs with status tracking
- Real-time status updates

### User Interface
- Responsive design for all screen sizes
- Material Design 3 components
- Dark and light theme support
- Accessibility features

## Development

### Adding New Features

1. Create models for new data structures
2. Implement providers for state management
3. Build screens and widgets
4. Add API integration
5. Test thoroughly

### Code Style

Follow the Dart style guide and use:
- Proper null safety
- Async/await for asynchronous operations
- Provider for state management
- Constants for reusable values

## Testing

Run tests with:
```bash
flutter test
```

## Deployment

### Android
1. Generate signing key
2. Configure signing in `android/app/build.gradle`
3. Build release APK or App Bundle

### iOS
1. Set up Apple Developer account
2. Configure code signing
3. Archive and distribute via App Store Connect

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes and test thoroughly
4. Submit a pull request

## License

MIT License - see the main project LICENSE file for details.
