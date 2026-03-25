class FIRModel {
  final String id;
  final String firNo;
  final String psCode;
  final String psName;
  final String status;
  final String incidentDescription;
  final String incidentLocation;
  final DateTime incidentDate;
  final DateTime? slaDeadline;
  final DateTime createdAt;
  final DateTime updatedAt;

  FIRModel({
    required this.id,
    required this.firNo,
    required this.psCode,
    required this.psName,
    required this.status,
    required this.incidentDescription,
    required this.incidentLocation,
    required this.incidentDate,
    this.slaDeadline,
    required this.createdAt,
    required this.updatedAt,
  });

  factory FIRModel.fromJson(Map<String, dynamic> json) {
    return FIRModel(
      id: json['id'],
      firNo: json['firNo'],
      psCode: json['psCode'],
      psName: json['psName'] ?? 'Unknown Police Station',
      status: json['status'],
      incidentDescription: json['incidentDescription'],
      incidentLocation: json['incidentLocation'],
      incidentDate: DateTime.parse(json['incidentDate']),
      slaDeadline: json['slaDeadline'] != null
          ? DateTime.parse(json['slaDeadline'])
          : null,
      createdAt: DateTime.parse(json['createdAt']),
      updatedAt: DateTime.parse(json['updatedAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'firNo': firNo,
      'psCode': psCode,
      'psName': psName,
      'status': status,
      'incidentDescription': incidentDescription,
      'incidentLocation': incidentLocation,
      'incidentDate': incidentDate.toIso8601String(),
      'slaDeadline': slaDeadline?.toIso8601String(),
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }
}
