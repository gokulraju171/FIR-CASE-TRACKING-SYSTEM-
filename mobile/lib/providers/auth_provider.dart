import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:fir_tracker/models/user_model.dart';

class AuthProvider with ChangeNotifier {
  UserModel? _user;
  String? _token;
  bool _isLoading = false;
  bool _isAuthenticated = false;

  UserModel? get user => _user;
  String? get token => _token;
  bool get isLoading => _isLoading;
  bool get isAuthenticated => _isAuthenticated;

  AuthProvider() {
    _loadAuthData();
  }

  Future<void> _loadAuthData() async {
    setLoading(true);
    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('auth_token');
      final userJson = prefs.getString('user_data');

      if (token != null && userJson != null) {
        _token = token;
        _user = UserModel.fromJson(userJson);
        _isAuthenticated = true;
      }
    } catch (e) {
      if (kDebugMode) {
        print('Error loading auth data: $e');
      }
    } finally {
      setLoading(false);
    }
  }

  Future<void> requestOtp(String phoneNumber) async {
    setLoading(true);
    try {
      // TODO: Implement API call to request OTP
      await Future.delayed(const Duration(seconds: 2)); // Simulate API call
    } finally {
      setLoading(false);
    }
  }

  Future<void> verifyOtp(String phoneNumber, String otp) async {
    setLoading(true);
    try {
      // TODO: Implement API call to verify OTP
      await Future.delayed(const Duration(seconds: 2)); // Simulate API call
      
      // Simulate successful login
      _user = UserModel(
        id: '1',
        name: 'John Doe',
        phone: phoneNumber,
        role: 'citizen',
        aadharHash: 'hashed_aadhar_123',
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      );
      _token = 'mock_jwt_token_$phoneNumber';
      _isAuthenticated = true;

      // Save to shared preferences
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('auth_token', _token!);
      await prefs.setString('user_data', _user!.toJson());

      notifyListeners();
    } catch (e) {
      rethrow;
    } finally {
      setLoading(false);
    }
  }

  Future<void> logout() async {
    _user = null;
    _token = null;
    _isAuthenticated = false;

    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
    await prefs.remove('user_data');

    notifyListeners();
  }

  void setLoading(bool loading) {
    _isLoading = loading;
    notifyListeners();
  }
}
