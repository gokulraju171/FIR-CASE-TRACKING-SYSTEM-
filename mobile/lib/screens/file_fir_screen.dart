import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:fir_tracker/providers/fir_provider.dart';

class FileFIRScreen extends StatefulWidget {
  const FileFIRScreen({super.key});

  @override
  State<FileFIRScreen> createState() => _FileFIRScreenState();
}

class _FileFIRScreenState extends State<FileFIRScreen> {
  final _formKey = GlobalKey<FormState>();
  final _incidentDescriptionController = TextEditingController();
  final _incidentLocationController = TextEditingController();
  final _psCodeController = TextEditingController();
  final _psNameController = TextEditingController();

  DateTime? _incidentDate;
  bool _isLoading = false;

  @override
  void dispose() {
    _incidentDescriptionController.dispose();
    _incidentLocationController.dispose();
    _psCodeController.dispose();
    _psNameController.dispose();
    super.dispose();
  }

  Future<void> _selectDate(BuildContext context) async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: DateTime.now(),
      firstDate: DateTime(2000),
      lastDate: DateTime.now(),
    );
    if (picked != null && picked != _incidentDate) {
      setState(() {
        _incidentDate = picked;
      });
    }
  }

  Future<void> _submitFIR() async {
    if (_formKey.currentState!.validate() && _incidentDate != null) {
      setState(() {
        _isLoading = true;
      });

      try {
        // TODO: Implement API call to file FIR
        await Future.delayed(const Duration(seconds: 2)); // Simulate API call
        
        // Show success message
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('FIR filed successfully!')),
        );

        // Clear form
        _formKey.currentState!.reset();
        setState(() {
          _incidentDate = null;
        });

        // Refresh FIR list
        final firProvider = Provider.of<FIRProvider>(context, listen: false);
        await firProvider.loadFIRs();

      } catch (e) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Failed to file FIR: $e')),
        );
      } finally {
        setState(() {
          _isLoading = false;
        });
      }
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please fill all required fields')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('File New FIR'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Form(
          key: _formKey,
          child: ListView(
            children: [
              TextFormField(
                controller: _incidentDescriptionController,
                decoration: const InputDecoration(
                  labelText: 'Incident Description *',
                  border: OutlineInputBorder(),
                ),
                maxLines: 3,
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please describe the incident';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _incidentLocationController,
                decoration: const InputDecoration(
                  labelText: 'Incident Location *',
                  border: OutlineInputBorder(),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter the location';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _psCodeController,
                decoration: const InputDecoration(
                  labelText: 'Police Station Code *',
                  border: OutlineInputBorder(),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter PS code';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _psNameController,
                decoration: const InputDecoration(
                  labelText: 'Police Station Name',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 16),
              ListTile(
                title: Text(
                  _incidentDate == null
                      ? 'Select Incident Date *'
                      : 'Incident Date: ${_incidentDate!.toString().split(' ')[0]}',
                ),
                trailing: const Icon(Icons.calendar_today),
                onTap: () => _selectDate(context),
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: _isLoading ? null : _submitFIR,
                child: _isLoading
                    ? const CircularProgressIndicator()
                    : const Text('File FIR'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
