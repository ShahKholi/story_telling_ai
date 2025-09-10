class StoryResponse {
  final String story;

  StoryResponse({required this.story});

  factory StoryResponse.fromJson(Map<String, dynamic> json) {
    return StoryResponse(
      story: json['story'] ?? '',
    );
  }
}