class SpeechResponse {
  final String url;
  final String key;

  SpeechResponse({required this.url, required this.key});

  factory SpeechResponse.fromJson(Map<String, dynamic> json) {
    return SpeechResponse(
      url: json['url'] ?? '',
      key: json['key'] ?? '',
    );
  }
}