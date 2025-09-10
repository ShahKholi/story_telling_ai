class StoryRequest {
  final String prompt;
  final String language;
  final String tone;
  final String length;

  StoryRequest({
    required this.prompt,
    this.language = 'English',
    this.tone = 'funny',
    this.length = 'short',
  });

  Map<String, dynamic> toJson() {
    return {
      'prompt': prompt,
      'language': language,
      'tone': tone,
      'length': length,
    };
  }
}