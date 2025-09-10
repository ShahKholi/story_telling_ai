import 'dart:convert';
import 'package:flutter/cupertino.dart';
import 'package:http/http.dart' as http;

import '../config/app_config.dart';
import '../models/speech_request_model.dart';
import '../models/speech_response_model.dart';
import '../models/story_request_model.dart';
import '../models/story_response_model.dart';


class ApiService {
  final String baseUrl = AppConfig.apiBaseUrl;
  final http.Client _client = http.Client();

  Future<StoryResponse> generateStory(StoryRequest request) async {
    try {
      debugPrint('Using baseUrl: $baseUrl');
      final response = await _client.post(
        // baseUrl already contains /api/stories, so call /generate-story
        Uri.parse('$baseUrl/generate-story'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode(request.toJson()),
      );

      debugPrint('POST $baseUrl/generate-story -> ${response.statusCode}');
      debugPrint('Response body: ${response.body}');

      if (response.statusCode == 200) {
        return StoryResponse.fromJson(jsonDecode(response.body));
      } else {
        throw ApiException(
          'Failed to generate story',
          response.statusCode,
          response.body,
        );
      }
    } catch (e, st) {
      debugPrint('generateStory exception: $e\n$st');
      if (e is ApiException) rethrow;
      throw ApiException('Network error', 0, e.toString());
    }
  }

  Future<SpeechResponse> synthesizeSpeech(SpeechRequest request) async {
    try {
      final response = await _client.post(
        Uri.parse('$baseUrl/synthesize'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode(request.toJson()),
      );

      debugPrint('POST $baseUrl/synthesize -> ${response.statusCode}');
      debugPrint('Response body: ${response.body}');

      if (response.statusCode == 200) {
        return SpeechResponse.fromJson(jsonDecode(response.body));
      } else {
        throw ApiException(
          'Failed to synthesize speech',
          response.statusCode,
          response.body,
        );
      }
    } catch (e, st) {
      debugPrint('synthesizeSpeech exception: $e\n$st');
      if (e is ApiException) rethrow;
      throw ApiException('Network error', 0, e.toString());
    }
  }

  void dispose() {
    _client.close();
  }
}

class ApiException implements Exception {
  final String message;
  final int statusCode;
  final String response;

  ApiException(this.message, this.statusCode, this.response);

  @override
  String toString() {
    return 'ApiException: $message (Status $statusCode)';
  }
}