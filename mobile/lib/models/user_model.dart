import 'dart:convert';

class UserModel {
  final String id;
  final String name;
  final String phone;
  final String role;
  final String aadharHash;
  final DateTime createdAt;
  final DateTime updatedAt;

  UserModel({
    required this.id,
    required this.name,
    required this.phone,
    required this.role,
    required this.aadharHash,
    required this.createdAt,
    required this.updatedAt,
  });

  factory UserModel.fromJson(String jsonString) {
    // Parse the JSON string to a Map
    final json = jsonDecode(jsonString) as Map<String, dynamic>;
    return UserModel(
      id: json['id'],
      name: json['name'],
      phone: json['phone'],
      role: json['role'],
      aadharHash: json['aadharHash'],
      createdAt: DateTime.parse(json['createdAt']),
      updatedAt: DateTime.parse(json['updatedAt']),
    );
  }

  String toJson() {
    return jsonEncode({
      'id': id,
      'name': name,
      'phone': phone,
      'role': role,
      'aadharHash': aadharHash,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    });
  }
}
