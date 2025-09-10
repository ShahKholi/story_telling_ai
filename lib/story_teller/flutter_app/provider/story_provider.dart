import 'package:flutter/material.dart';
import 'package:audioplayers/audioplayers.dart';

import '../models/speech_request_model.dart';
import '../models/story_request_model.dart';
import '../models/voice_model.dart';
import '../services/api_service.dart';


class StoryProvider extends ChangeNotifier {
  final ApiService _apiService = ApiService();
  final AudioPlayer _audioPlayer = AudioPlayer();

  String _topic = "crow story";
  String _language = "English";
  Voice _selectedVoice = availableVoices[0];
  String _storyText = "";
  bool _isLoading = false;
  bool _isPlaying = false;
  bool _followUpVisible = false;
  String? _errorMessage;

  // Getters
  String get topic => _topic;
  String get language => _language;
  Voice get selectedVoice => _selectedVoice;
  String get storyText => _storyText;
  bool get isLoading => _isLoading;
  bool get isPlaying => _isPlaying;
  bool get followUpVisible => _followUpVisible;
  String? get errorMessage => _errorMessage;

  // Available voice options
  static final List<Voice> availableVoices = [
    Voice(id: "GBv7mTt0atIp3Br8iCZE", label: "Narrator 1 (male)"),
    Voice(id: "21m00Tcm4TlvDq8ikWAM", label: "Narrator 2 (female)"),
    Voice(id: "voice-placeholder-3", label: "Cartoon narrator"),
  ];

  // Setters
  void setTopic(String topic) {
    _topic = topic;
    notifyListeners();
  }

  void setLanguage(String language) {
    _language = language;
    notifyListeners();
  }

  void setSelectedVoice(Voice voice) {
    _selectedVoice = voice;
    notifyListeners();
  }

  void _setError(String? message) {
    _errorMessage = message;
    notifyListeners();
  }

  void cycleLanguage() {
    final List<String> languages = ["English", "Tamil", "Hindi", "Spanish"];
    final int currentIndex = languages.indexOf(_language);
    _language = languages[(currentIndex + 1) % languages.length];
    notifyListeners();
  }

  void cycleVoice(bool forward) {
    final int currentIndex = availableVoices.indexOf(_selectedVoice);
    if (forward) {
      _selectedVoice = availableVoices[(currentIndex + 1) % availableVoices.length];
    } else {
      _selectedVoice = availableVoices[(currentIndex - 1 + availableVoices.length) % availableVoices.length];
    }
    notifyListeners();
  }

  Future<void> generateAndPlayStory({String? relatedTo}) async {
    _isLoading = true;
    _storyText = "";
    _followUpVisible = false;
    _errorMessage = null;
    notifyListeners();

    try {
      // Stop any playing audio
      await _audioPlayer.stop();

      // Generate story
      final storyRequest = StoryRequest(
        prompt: relatedTo != null ? "Another story related to: $relatedTo" : _topic,
        language: _language,
      );

      final storyResponse = await _apiService.generateStory(storyRequest);
      _storyText = storyResponse.story;
      notifyListeners();

      // Synthesize speech
      final speechRequest = SpeechRequest(
        text: _storyText,
        voiceId: _selectedVoice.id,
      );

      final speechResponse = await _apiService.synthesizeSpeech(speechRequest);

      // Play audio
      await _audioPlayer.play(UrlSource(speechResponse.url));
      _isPlaying = true;
      notifyListeners();

      // Listen for playback completion
      _audioPlayer.onPlayerComplete.listen((event) {
        _isPlaying = false;
        _followUpVisible = true;
        notifyListeners();
      });
    } catch (e) {
      _setError(e is ApiException ? e.message : e.toString());
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> replayStory() async {
    if (_storyText.isEmpty) return;

    try {
      await _audioPlayer.stop();
      await _audioPlayer.resume();
      _isPlaying = true;
      notifyListeners();
    } catch (e) {
      _setError("Error replaying audio: ${e.toString()}");
    }
  }

  void dismissFollowUp() {
    _followUpVisible = false;
    notifyListeners();
  }

  void clearError() {
    _errorMessage = null;
    notifyListeners();
  }

  @override
  void dispose() {
    _audioPlayer.dispose();
    _apiService.dispose();
    super.dispose();
  }
}