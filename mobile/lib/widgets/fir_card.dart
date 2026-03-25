import 'package:flutter/material.dart';
import 'package:fir_tracker/models/fir_model.dart';

class FIRCard extends StatelessWidget {
  final FIRModel fir;

  const FIRCard({super.key, required this.fir});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 16),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  fir.firNo,
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                ),
                _buildStatusBadge(fir.status),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              'Police Station: ${fir.psName} (${fir.psCode})',
              style: Theme.of(context).textTheme.bodyMedium,
            ),
            const SizedBox(height: 8),
            Text(
              'Incident: ${fir.incidentDescription}',
              style: Theme.of(context).textTheme.bodyMedium,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 8),
            Text(
              'Location: ${fir.incidentLocation}',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 8),
            Text(
              'Date: ${_formatDate(fir.incidentDate)}',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 8),
            if (fir.slaDeadline != null)
              Text(
                'SLA Deadline: ${_formatDate(fir.slaDeadline!)}',
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: _isDeadlinePassed(fir.slaDeadline!)
                          ? Colors.red
                          : Colors.green,
                    ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatusBadge(String status) {
    Color backgroundColor;
    Color textColor;

    switch (status.toLowerCase()) {
      case 'registered':
        backgroundColor = Colors.blue;
        textColor = Colors.white;
        break;
      case 'under_investigation':
        backgroundColor = Colors.orange;
        textColor = Colors.white;
        break;
      case 'chargesheet_filed':
        backgroundColor = Colors.purple;
        textColor = Colors.white;
        break;
      case 'court_processing':
        backgroundColor = Colors.indigo;
        textColor = Colors.white;
        break;
      case 'disposed':
        backgroundColor = Colors.green;
        textColor = Colors.white;
        break;
      case 'closed':
        backgroundColor = Colors.grey;
        textColor = Colors.white;
        break;
      default:
        backgroundColor = Colors.grey;
        textColor = Colors.white;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        status.replaceAll('_', ' ').toUpperCase(),
        style: TextStyle(
          color: textColor,
          fontSize: 10,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }

  String _formatDate(DateTime date) {
    return '${date.day}/${date.month}/${date.year}';
  }

  bool _isDeadlinePassed(DateTime deadline) {
    return deadline.isBefore(DateTime.now());
  }
}
