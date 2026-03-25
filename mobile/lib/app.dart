import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'package:fir_tracker/providers/theme_provider.dart';
import 'package:fir_tracker/providers/auth_provider.dart';
import 'package:fir_tracker/screens/splash_screen.dart';
import 'package:fir_tracker/screens/login_screen.dart';
import 'package:fir_tracker/screens/home_screen.dart';
import 'package:fir_tracker/theme/app_theme.dart';

class FIRTrackerApp extends StatelessWidget {
  const FIRTrackerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer2<ThemeProvider, AuthProvider>(
      builder: (context, themeProvider, authProvider, child) {
        return MaterialApp(
          title: 'FIR Tracker',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.lightTheme,
          darkTheme: AppTheme.darkTheme,
          themeMode: themeProvider.themeMode,
          localizationsDelegates: const [
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          supportedLocales: const [
            Locale('en', 'US'),
            Locale('hi', 'IN'),
          ],
          home: _buildHomeScreen(authProvider),
        );
      },
    );
  }

  Widget _buildHomeScreen(AuthProvider authProvider) {
    if (authProvider.isLoading) {
      return const SplashScreen();
    } else if (authProvider.isAuthenticated) {
      return const HomeScreen();
    } else {
      return const LoginScreen();
    }
  }
}
