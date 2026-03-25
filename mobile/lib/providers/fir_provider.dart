import 'package:flutter/foundation.dart';
import 'package:fir_tracker/models/fir_model.dart';

class FIRProvider with ChangeNotifier {
  List<FIRModel> _firs = [];
  bool _isLoading = false;

  List<FIRModel> get firs => _firs;
  bool get isLoading => _isLoading;

  Future<void> loadFIRs() async {
    setLoading(true);
    try {
      // TODO: Implement API call to fetch FIRs
      await Future.delayed(const Duration(seconds: 2)); // Simulate API call
      // Simulate fetching FIRs
      _firs = [
        FIRModel(
          id: '1',
          firNo: 'FIR123',
          psCode: 'PS001',
          psName: 'Central Police Station',
          status: 'registered',
          incidentDescription: 'Theft in the market',
          incidentLocation: 'Market Street',
          incidentDate: DateTime.now(),
          slaDeadline: DateTime.now().add(const Duration(days: 7)),
          createdAt: DateTime.now(),
          updatedAt: DateTime.now(),
        ),
        // Add more FIRs as needed
      ];
    } catch (e) {
      if (kDebugMode) {
        print('Error loading FIRs: $e');
      }
    } finally {
      setLoading(false);
    }
  }

  void setLoading(bool loading) {
    _isLoading = loading;
    notifyListeners();
  }
}
