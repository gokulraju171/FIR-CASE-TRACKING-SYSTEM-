import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:fir_tracker/providers/fir_provider.dart';
import 'package:fir_tracker/widgets/fir_card.dart';

class FIRListScreen extends StatefulWidget {
  const FIRListScreen({super.key});

  @override
  State<FIRListScreen> createState() => _FIRListScreenState();
}

class _FIRListScreenState extends State<FIRListScreen> {
  @override
  void initState() {
    super.initState();
    _loadFIRs();
  }

  Future<void> _loadFIRs() async {
    final firProvider = Provider.of<FIRProvider>(context, listen: false);
    await firProvider.loadFIRs();
  }

  @override
  Widget build(BuildContext context) {
    final firProvider = Provider.of<FIRProvider>(context);

    return Scaffold(
      body: firProvider.isLoading
          ? const Center(child: CircularProgressIndicator())
          : firProvider.firs.isEmpty
              ? const Center(
                  child: Text('No FIRs found'),
                )
              : RefreshIndicator(
                  onRefresh: _loadFIRs,
                  child: ListView.builder(
                    padding: const EdgeInsets.all(16),
                    itemCount: firProvider.firs.length,
                    itemBuilder: (context, index) {
                      final fir = firProvider.firs[index];
                      return FIRCard(fir: fir);
                    },
                  ),
                ),
    );
  }
}
