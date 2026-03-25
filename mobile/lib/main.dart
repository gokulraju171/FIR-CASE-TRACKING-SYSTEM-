import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:fir_tracker/app.dart';
import 'package:fir_tracker/providers/auth_provider.dart';
import 'package:fir_tracker/providers/fir_provider.dart';
import 'package:fir_tracker/providers/theme_provider.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => ThemeProvider()),
        ChangeNotifierProvider(create: (_) => AuthProvider()),
        ChangeNotifierProvider(create: (_) => FirProvider()),
      ],
      child: const FIRTrackerApp(),
    ),
  );
}
