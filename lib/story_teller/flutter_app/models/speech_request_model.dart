class SpeechRequest {
  final String text;
  final String voiceId;

  SpeechRequest({required this.text, required this.voiceId});

  Map<String, dynamic> toJson() {
    return {
      'text': text,
      'voiceId': voiceId,
    };
  }
}